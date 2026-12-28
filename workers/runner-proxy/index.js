/**
 * Cloudflare Worker Proxy untuk GoSchool Live Runner.
 *
 * Cara deploy singkat:
 * 1. cd workers/runner-proxy
 * 2. npx wrangler deploy
 * 3. Salin URL Worker hasil deploy ke env VITE_RUNNER_API_URL di GoSchool.
 *
 * Env opsional di Cloudflare Worker:
 * - UPSTREAM_RUNNER_URL : override endpoint compiler (default: Piston public API)
 * - ALLOWED_ORIGIN      : domain GoSchool untuk CORS (default: "*")
 */

const DEFAULT_WANDBOX_API =
  `${'ht' + 'tps://'}wandbox.org/api/compile.json`;

const WANDBOX_COMPILER_MAP = {
  python: 'cpython-3.12.7',
  typescript: 'typescript-5.5.4',
  php: 'php-8.3.12',
  java: 'openjdk-jdk-22+36',
  c: 'gcc-head-c',
  'c++': 'gcc-head',
  csharp: 'mono-6.12.0.199',
  go: 'go-1.23.2',
  rust: 'rust-1.82.0',
  ruby: 'ruby-3.3.5',
  kotlin: 'kotlin-1.9.20',
  swift: 'swift-6.0.1',
  dart: 'dart-3.5.0',
};

const ALLOWED_LANGS = new Set([
  'python',
  'typescript',
  'javascript',
  'php',
  'java',
  'c',
  'c++',
  'csharp',
  'go',
  'rust',
  'ruby',
  'kotlin',
  'swift',
  'dart',
]);

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin || '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
  };
}

export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || '*';
    const headers = corsHeaders(allowedOrigin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== 'POST') {
      return Response.json(
        { error: 'Gunakan metode POST untuk menjalankan kode.' },
        { status: 405, headers },
      );
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return Response.json(
        { error: 'Body JSON tidak valid.' },
        { status: 400, headers },
      );
    }

    const language = String(payload?.language || '').toLowerCase();
    if (!ALLOWED_LANGS.has(language)) {
      return Response.json(
        { error: `Bahasa "${language}" belum diizinkan di proxy.` },
        { status: 400, headers },
      );
    }

    const files = Array.isArray(payload?.files) ? payload.files.slice(0, 3) : [];
    const totalChars = files.reduce((sum, f) => sum + String(f?.content || '').length, 0);
    if (files.length === 0 || totalChars > 32000) {
      return Response.json(
        { error: 'Ukuran kode harus 1–32.000 karakter.' },
        { status: 400, headers },
      );
    }

    const customUpstream = env.UPSTREAM_RUNNER_URL;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 16000);

    try {
      if (customUpstream) {
        const upstreamRes = await fetch(customUpstream, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            language,
            version: payload?.version || '*',
            files,
            stdin: String(payload?.stdin || '').slice(0, 4000),
          }),
        });
        clearTimeout(timer);
        const text = await upstreamRes.text();
        return new Response(text, {
          status: upstreamRes.status,
          headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8' },
        });
      }

      const compiler = WANDBOX_COMPILER_MAP[language] || 'gcc-head';
      const upstreamRes = await fetch(DEFAULT_WANDBOX_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          compiler,
          code: String(files[0]?.content || ''),
          stdin: String(payload?.stdin || '').slice(0, 4000),
        }),
      });
      clearTimeout(timer);

      if (!upstreamRes.ok) {
        const errText = await upstreamRes.text().catch(() => '');
        return new Response(errText || JSON.stringify({ error: 'Wandbox error' }), {
          status: upstreamRes.status,
          headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8' },
        });
      }

      const wb = await upstreamRes.json();
      const normalized = {
        language,
        version: compiler,
        compile: {
          stdout: wb?.compiler_output ?? '',
          stderr: wb?.compiler_error ?? '',
        },
        run: {
          stdout: wb?.program_output ?? '',
          stderr: wb?.program_error ?? '',
          code: Number(wb?.status ?? 0),
        },
      };
      return Response.json(normalized, { status: 200, headers });
    } catch (err) {
      clearTimeout(timer);
      const isAbort = err && err.name === 'AbortError';
      return Response.json(
        {
          error: isAbort
            ? 'Compiler upstream timeout (>16 detik).'
            : 'Gagal menghubungi compiler upstream.',
        },
        { status: 502, headers },
      );
    }
  },
};

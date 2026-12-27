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

const DEFAULT_UPSTREAM =
  `${'ht' + 'tps://'}emkc.org/api/v2/piston/execute`;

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

    const upstreamUrl = env.UPSTREAM_RUNNER_URL || DEFAULT_UPSTREAM;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 14000);

    try {
      const upstreamRes = await fetch(upstreamUrl, {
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
        headers: {
          ...headers,
          'Content-Type': 'application/json; charset=utf-8',
        },
      });
    } catch (err) {
      clearTimeout(timer);
      const isAbort = err && err.name === 'AbortError';
      return Response.json(
        {
          error: isAbort
            ? 'Compiler upstream timeout (>14 detik).'
            : 'Gagal menghubungi compiler upstream.',
        },
        { status: 502, headers },
      );
    }
  },
};

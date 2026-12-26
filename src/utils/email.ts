const TYPO_DOMAINS: Record<string, string> = {
  'gmial.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmail.con': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahoo.con': 'yahoo.com',
  'outlok.com': 'outlook.com',
  'hotmal.com': 'hotmail.com',
};

const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com',
  'tempmail.com',
  'temp-mail.org',
  'guerrillamail.com',
  '10minutemail.com',
  'yopmail.com',
  'trashmail.com',
  'sharklasers.com',
  'fakeinbox.com',
  'dispostable.com',
  'getnada.com',
  'maildrop.cc',
]);

const RESERVED_TLDS = ['.test', '.local', '.invalid', '.example', '.localhost', '.lan', '.internal'];

export function validateEmailAddress(raw: string): {
  ok: boolean;
  error?: string;
  clean: string;
} {
  const clean = raw.trim().toLowerCase();
  const basicRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
  if (!clean || !basicRegex.test(clean)) {
    return {
      ok: false,
      error: 'Masukkan format email yang valid (contoh: nama@gmail.com).',
      clean,
    };
  }

  const domain = clean.split('@')[1] ?? '';

  const matchedTld = RESERVED_TLDS.find((tld) => domain.endsWith(tld));
  if (matchedTld) {
    return {
      ok: false,
      error: `Domain "${matchedTld}" adalah domain uji coba/lokal dan tidak bisa menerima email OTP. Gunakan email asli seperti @gmail.com.`,
      clean,
    };
  }

  if (TYPO_DOMAINS[domain]) {
    return {
      ok: false,
      error: `Domain "${domain}" sepertinya salah ketik. Maksudmu "${TYPO_DOMAINS[domain]}"?`,
      clean,
    };
  }

  if (DISPOSABLE_DOMAINS.has(domain)) {
    return {
      ok: false,
      error: 'Email sementara/sekali pakai tidak diizinkan. Gunakan email aktif (mis. Gmail).',
      clean,
    };
  }

  return { ok: true, clean };
}

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { EducationLevel, ProgressState } from '../data/types';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim();

export const isCloudConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl.startsWith('http') &&
    !supabaseUrl.includes('ISI_DENGAN'),
);

export const supabase: SupabaseClient | null = isCloudConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storageKey: 'goschool_auth_session',
      },
    })
  : null;

export async function fetchCloudProgress(userId: string): Promise<Partial<ProgressState> | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('user_progress')
    .select('progress_json')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    console.error('[GoSchool Cloud Sync] fetch error:', error.message, error);
    return null;
  }
  if (!data) return null;
  return (data.progress_json as Partial<ProgressState>) ?? null;
}

export async function pushCloudProgress(userId: string, state: ProgressState): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('user_progress').upsert(
    {
      user_id: userId,
      progress_json: state,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id' },
  );
  if (error) {
    console.error('[GoSchool Cloud Sync] push error:', error.message, error);
    return false;
  }
  return true;
}

export async function updateCloudUserMetadata(payload: {
  full_name?: string;
  education_level?: EducationLevel;
  bio?: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: 'Mode Cloud belum aktif.' };
  const { error } = await supabase.auth.updateUser({ data: payload });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function updateCloudAccountCredentials(payload: {
  email?: string;
  password?: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: 'Mode Cloud belum aktif.' };
  const { error } = await supabase.auth.updateUser(payload);
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

function getRedirectUrl(): string | undefined {
  if (typeof window === 'undefined') return undefined;
  return window.location.origin;
}

export async function sendPasswordResetLink(
  email: string,
): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: 'Mode Cloud belum aktif.' };
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
    redirectTo: getRedirectUrl(),
  });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function finishPasswordRecovery(
  newPassword: string,
): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: 'Mode Cloud belum aktif.' };
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) return { ok: false, error: error.message };
  await supabase.auth.signOut();
  return { ok: true };
}

export async function resendSignupConfirmation(
  email: string,
): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: 'Mode Cloud belum aktif.' };
  const { error } = await supabase.auth.resend({
    type: 'signup',
    email: email.trim(),
    options: {
      emailRedirectTo: getRedirectUrl(),
    },
  });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function uploadAvatarToStorage(
  userId: string,
  blob: Blob,
): Promise<string | null> {
  if (!supabase || !userId) return null;
  const path = `${userId}/avatar.jpg`;
  const { error } = await supabase.storage.from('avatars').upload(path, blob, {
    contentType: 'image/jpeg',
    upsert: true,
  });
  if (error) {
    console.error('[GoSchool Storage] avatar upload error:', error.message, error);
    return null;
  }
  const { data } = supabase.storage.from('avatars').getPublicUrl(path);
  return data.publicUrl ? `${data.publicUrl}?t=${Date.now()}` : null;
}

export interface CertificateRecord {
  cert_code: string;
  track_id: string;
  track_name: string;
  holder_name: string;
  issued_at: string;
}

export async function registerCertificateInCloud(payload: {
  certCode: string;
  userId: string;
  trackId: string;
  trackName: string;
  holderName: string;
}): Promise<boolean> {
  if (!supabase || !payload.userId) return false;
  const { error } = await supabase.from('certificates').upsert(
    {
      cert_code: payload.certCode,
      user_id: payload.userId,
      track_id: payload.trackId,
      track_name: payload.trackName,
      holder_name: payload.holderName,
      issued_at: new Date().toISOString(),
    },
    { onConflict: 'cert_code' },
  );
  if (error) {
    console.error('[GoSchool Certificates] register error:', error.message, error);
    return false;
  }
  return true;
}

export async function verifyCertificateInCloud(
  certCode: string,
): Promise<{ status: 'found' | 'not_found' | 'unavailable'; record?: CertificateRecord }> {
  if (!supabase) return { status: 'unavailable' };
  const clean = certCode.trim().toUpperCase();
  const { data, error } = await supabase
    .from('certificates')
    .select('cert_code, track_id, track_name, holder_name, issued_at')
    .eq('cert_code', clean)
    .maybeSingle();
  if (error) {
    console.error('[GoSchool Certificates] verify error:', error.message, error);
    return { status: 'unavailable' };
  }
  if (!data) return { status: 'not_found' };
  return { status: 'found', record: data as CertificateRecord };
}

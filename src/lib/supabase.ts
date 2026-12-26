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
  if (error) return null;
  const { data } = supabase.storage.from('avatars').getPublicUrl(path);
  return data.publicUrl ? `${data.publicUrl}?t=${Date.now()}` : null;
}

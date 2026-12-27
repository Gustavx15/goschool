import { useEffect, useRef, useState } from 'react';
import {
 Award,
 Camera,
 CheckCircle2,
 Cloud,
 Flame,
 GraduationCap,
 KeyRound,
 LogIn,
 LogOut,
 Mail,
 Save,
 Download,
 ImageDown,
 Trash2,
 Upload,
 User,
 Zap,
} from 'lucide-react';
import type { EducationLevel, ProgressStats } from '../data/types';
import {
 isCloudConfigured,
 updateCloudAccountCredentials,
 updateCloudUserMetadata,
 uploadAvatarToStorage,
} from '../lib/supabase';
import { validateEmailAddress } from '../utils/email';
import { ActivityHeatmap } from './ActivityHeatmap';

interface ProfileViewProps {
 stats: ProgressStats;
 userId?: string | null;
 userEmail: string | null;
 syncStatus: 'idle' | 'syncing' | 'synced' | 'error';
 totalTracks: number;
 onUpdateProfile: (patch: {
 displayName?: string;
 educationLevel?: EducationLevel;
 bio?: string;
 avatarUrl?: string;
 dailyGoal?: number;
 }) => void;
 onOpenAuth: (mode?: 'login' | 'register') => void;
 onSignOut: () => void;
 onGoToAchievements: () => void;
 onImportProgress?: (raw: Record<string, unknown>) => void;
 onToast: (title: string, message?: string, tone?: 'info' | 'xp' | 'warn') => void;
}

const EDUCATION_OPTIONS: EducationLevel[] = [
 'SD',
 'SMP',
 'SMA / SMK',
 'Kuliah',
 'Sudah Bekerja',
];

const GOAL_OPTIONS = [
 { value: 30, label: 'Santai', desc: '30 XP/hari' },
 { value: 60, label: 'Rutin', desc: '60 XP/hari' },
 { value: 100, label: 'Intensif', desc: '100 XP/hari' },
];

export function ProfileView({
 stats,
 userId,
 userEmail,
 syncStatus,
 totalTracks,
 onUpdateProfile,
 onOpenAuth,
 onSignOut,
 onGoToAchievements,
 onImportProgress,
 onToast,
}: ProfileViewProps) {
 const [name, setName] = useState(stats.displayName);
 const [edu, setEdu] = useState<EducationLevel>(stats.educationLevel);
 const [bio, setBio] = useState(stats.bio);
 const [savingProfile, setSavingProfile] = useState(false);

 const [newEmail, setNewEmail] = useState(userEmail ?? '');
 const [newPassword, setNewPassword] = useState('');
 const [confirmPassword, setConfirmPassword] = useState('');
 const [savingCreds, setSavingCreds] = useState(false);

 const fileInputRef = useRef<HTMLInputElement>(null);
 const importInputRef = useRef<HTMLInputElement>(null);

 const handleExportBackup = () => {
 try {
 const payload = {
 exportedAt: new Date().toISOString(),
 app: 'GoSchool',
 progress: stats,
 };
 const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
 const url = URL.createObjectURL(blob);
 const a = document.createElement('a');
 a.href = url;
 a.download = 'goschool-backup.json';
 a.click();
 URL.revokeObjectURL(url);
 onToast('Backup diunduh', 'File goschool-backup.json siap disimpan.', 'xp');
 } catch {
 onToast('Gagal ekspor backup', undefined, 'warn');
 }
 };

 const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
 const file = e.target.files?.[0];
 e.target.value = '';
 if (!file || !onImportProgress) return;
 const reader = new FileReader();
 reader.onload = () => {
 try {
 const parsed = JSON.parse(String(reader.result));
 const data = parsed?.progress ?? parsed;
 if (!data || typeof data !== 'object') throw new Error('invalid');
 onImportProgress(data as Record<string, unknown>);
 onToast('Backup berhasil dipulihkan!', undefined, 'xp');
 } catch {
 onToast('File backup tidak valid', 'Pastikan memakai file JSON dari GoSchool.', 'warn');
 }
 };
 reader.readAsText(file);
 };

 const handleDownloadShareCard = () => {
 try {
 const canvas = document.createElement('canvas');
 canvas.width = 1000;
 canvas.height = 520;
 const ctx = canvas.getContext('2d');
 if (!ctx) return;
 const grad = ctx.createLinearGradient(0, 0, 1000, 520);
 grad.addColorStop(0, '#0F766E');
 grad.addColorStop(0.6, '#0D9488');
 grad.addColorStop(1, '#0F172A');
 ctx.fillStyle = grad;
 ctx.fillRect(0, 0, 1000, 520);
 ctx.fillStyle = 'rgba(255,255,255,0.1)';
 ctx.fillRect(48, 48, 904, 424);
 ctx.fillStyle = '#CCFBF1';
 ctx.font = 'bold 22px system-ui, sans-serif';
 ctx.fillText('GOSCHOOL • RINGKASAN BELAJAR', 84, 110);
 ctx.fillStyle = '#FFFFFF';
 ctx.font = 'bold 46px system-ui, sans-serif';
 ctx.fillText(stats.displayName || 'Pelajar GoSchool', 84, 178);
 const metrics = [
 { label: 'LEVEL', value: String(stats.level) },
 { label: 'TOTAL XP', value: String(stats.xp) },
 { label: 'STREAK', value: stats.streak + ' hari' },
 { label: 'SERTIFIKAT', value: stats.completedTracks + '/' + totalTracks },
 ];
 metrics.forEach((m, i) => {
 const x = 84 + i * 212;
 ctx.fillStyle = 'rgba(255,255,255,0.14)';
 ctx.fillRect(x, 240, 192, 130);
 ctx.fillStyle = '#FFFFFF';
 ctx.font = 'bold 38px system-ui, sans-serif';
 ctx.fillText(m.value, x + 20, 310);
 ctx.fillStyle = '#CCFBF1';
 ctx.font = 'bold 15px system-ui, sans-serif';
 ctx.fillText(m.label, x + 20, 344);
 });
 ctx.fillStyle = '#E2E8F0';
 ctx.font = '600 18px system-ui, sans-serif';
 ctx.fillText('Modul selesai: ' + stats.completedLessons.length + ' • Akurasi: ' + stats.accuracy + '%', 84, 425);
 const url = canvas.toDataURL('image/png');
 const a = document.createElement('a');
 a.href = url;
 a.download = 'goschool-progress.png';
 a.click();
 onToast('Kartu pencapaian diunduh!', 'Siap dibagikan ke portofolio atau medsos.', 'xp');
 } catch {
 onToast('Gagal membuat kartu', undefined, 'warn');
 }
 };


 useEffect(() => {
 setName(stats.displayName);
 setEdu(stats.educationLevel);
 setBio(stats.bio);
 }, [stats.displayName, stats.educationLevel, stats.bio]);

 useEffect(() => {
 setNewEmail(userEmail ?? '');
 }, [userEmail]);

 const initials = (stats.displayName || userEmail || 'GS')
 .trim()
 .split(/\s+/)
 .slice(0, 2)
 .map((s) => s[0]?.toUpperCase() ?? '')
 .join('');

 const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
 const file = e.target.files?.[0];
 if (!file) return;
 if (!file.type.startsWith('image/')) {
 onToast('Format tidak didukung', 'Pilih file gambar JPG, PNG, atau WebP.', 'warn');
 return;
 }

 const reader = new FileReader();
 reader.onerror = () => {
 onToast('Gagal membaca file', 'Coba pilih gambar lain.', 'warn');
 };
 reader.onload = () => {
 const img = new Image();
 img.onerror = () => {
 onToast('Gambar rusak atau tidak didukung', 'Pilih file JPG, PNG, atau WebP lain.', 'warn');
 };
 img.onload = () => {
 const size = 240;
 const canvas = document.createElement('canvas');
 canvas.width = size;
 canvas.height = size;
 const ctx = canvas.getContext('2d');
 if (!ctx) return;

 const minSide = Math.min(img.width, img.height);
 const sx = (img.width - minSide) / 2;
 const sy = (img.height - minSide) / 2;
 ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

 const applyDataUrlFallback = () => {
 const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
 onUpdateProfile({ avatarUrl: dataUrl });
 onToast('Foto profil diperbarui!', 'Tersimpan otomatis di akunmu.', 'xp');
 };

 if (userId && isCloudConfigured) {
 canvas.toBlob(
 async (blob) => {
 if (!blob) {
 applyDataUrlFallback();
 return;
 }
 const publicUrl = await uploadAvatarToStorage(userId, blob);
 if (publicUrl) {
 onUpdateProfile({ avatarUrl: publicUrl });
 onToast('Foto profil diperbarui!', 'Tersimpan di Supabase Storage.', 'xp');
 } else {
 applyDataUrlFallback();
 }
 },
 'image/jpeg',
 0.84,
 );
 } else {
 applyDataUrlFallback();
 }
 };
 img.src = String(reader.result ?? '');
 };
 reader.readAsDataURL(file);
 e.target.value = '';
 };

 const handleSaveProfile = async (e: React.FormEvent) => {
 e.preventDefault();
 const cleanName = name.trim();
 if (cleanName.length > 0 && cleanName.length < 2) {
 onToast('Nama terlalu pendek', 'Masukkan minimal 2 karakter.', 'warn');
 return;
 }
 setSavingProfile(true);
 try {
 onUpdateProfile({
 displayName: cleanName,
 educationLevel: edu,
 bio: bio.trim(),
 });
 if (userEmail && isCloudConfigured) {
 const res = await updateCloudUserMetadata({
 full_name: cleanName,
 education_level: edu,
 bio: bio.trim(),
 });
 if (!res.ok) {
 onToast('Tersimpan lokal', res.error, 'warn');
 return;
 }
 }
 onToast('Profil berhasil disimpan!', 'Nama ini otomatis dipakai di sertifikatmu.', 'xp');
 } finally {
 setSavingProfile(false);
 }
 };

 const handleUpdateEmail = async (e: React.FormEvent) => {
 e.preventDefault();
 const check = validateEmailAddress(newEmail);
 if (!check.ok) {
 onToast('Email tidak valid', check.error, 'warn');
 return;
 }
 if (check.clean === userEmail?.toLowerCase()) {
 onToast('Email tidak berubah', 'Masukkan alamat email baru.', 'info');
 return;
 }
 setSavingCreds(true);
 try {
 const res = await updateCloudAccountCredentials({ email: check.clean });
 if (res.ok) {
 onToast(
 'Permintaan ganti email terkirim!',
 'Cek kotak masuk email lama & baru untuk konfirmasi.',
 'info',
 );
 } else {
 onToast('Gagal mengubah email', res.error, 'warn');
 }
 } finally {
 setSavingCreds(false);
 }
 };

 const handleUpdatePassword = async (e: React.FormEvent) => {
 e.preventDefault();
 if (newPassword.length < 6) {
 onToast('Password terlalu pendek', 'Minimal 6 karakter.', 'warn');
 return;
 }
 if (newPassword !== confirmPassword) {
 onToast('Konfirmasi tidak cocok', 'Pastikan kedua password sama.', 'warn');
 return;
 }
 setSavingCreds(true);
 try {
 const res = await updateCloudAccountCredentials({ password: newPassword });
 if (res.ok) {
 setNewPassword('');
 setConfirmPassword('');
 onToast('Password berhasil diperbarui!', undefined, 'xp');
 } else {
 onToast('Gagal mengubah password', res.error, 'warn');
 }
 } finally {
 setSavingCreds(false);
 }
 };

 return (
 <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
 <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
 <div>
 <h1 className="text-3xl font-black tracking-tight text-[#1E293B]">Profil Saya</h1>
 <p className="mt-1 text-sm font-semibold text-[#64748B]">
 Atur foto profil, nama sertifikat, jenjang pendidikan, dan keamanan akun.
 </p>
 </div>

 {userEmail ? (
 <div className="inline-flex items-center gap-2 rounded-2xl border-2 border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-extrabold text-emerald-800">
 <Cloud className="h-4 w-4" />
 {syncStatus === 'syncing'
 ? 'Menyinkronkan...'
 : syncStatus === 'error'
 ? 'Tersimpan lokal'
 : 'Auto-sync aktif'}
 </div>
 ) : (
 <button
 type="button"
 onClick={() => onOpenAuth('login')}
 className="inline-flex items-center gap-2 rounded-2xl bg-teal-600 px-4 py-2 text-xs font-black text-white transition hover:brightness-105"
 >
 <LogIn className="h-4 w-4" /> Masuk / Daftar Akun
 </button>
 )}
 </div>

 <div className="mb-6 rounded-3xl border border-[#E2E8F0] bg-white p-6">
 <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
 <div className="flex items-center gap-5">
 <div className="relative">
 {stats.avatarUrl ? (
 <img
 src={stats.avatarUrl}
 alt={stats.displayName || 'Foto Profil'}
 className="h-24 w-24 rounded-3xl border-4 border-[#E2E8F0] object-cover shadow-sm"
 />
 ) : (
 <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#0D9488] to-[#0284C7] text-2xl font-black text-white shadow-sm">
 {initials || <User className="h-10 w-10" />}
 </div>
 )}
 <button
 type="button"
 onClick={() => fileInputRef.current?.click()}
 title="Ganti foto profil"
 className="absolute -bottom-1.5 -right-1.5 flex h-9 w-9 items-center justify-center rounded-xl border-2 border-white bg-teal-600 text-white shadow transition hover:scale-105"
 >
 <Camera className="h-4 w-4" />
 </button>
 <input
 ref={fileInputRef}
 type="file"
 accept="image/png,image/jpeg,image/webp"
 onChange={handleAvatarUpload}
 className="hidden"
 />
 </div>

 <div>
 <h2 className="text-2xl font-black text-[#1E293B]">
 {stats.displayName || 'Pelajar GoSchool'}
 </h2>
 <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-bold text-[#64748B]">
 {stats.educationLevel && (
 <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 font-extrabold text-teal-700">
 <GraduationCap className="h-3.5 w-3.5" /> {stats.educationLevel}
 </span>
 )}
 <span>{userEmail ? userEmail : 'Belum masuk akun (Mode Tamu)'}</span>
 </div>
 {stats.avatarUrl && (
 <button
 type="button"
 onClick={() => {
 onUpdateProfile({ avatarUrl: '' });
 onToast('Foto profil dihapus', undefined, 'info');
 }}
 className="mt-2 inline-flex items-center gap-1 text-[11px] font-extrabold text-[#DC2626] hover:underline"
 >
 <Trash2 className="h-3 w-3" /> Hapus foto
 </button>
 )}
 </div>
 </div>

 <div className="grid grid-cols-3 gap-2 sm:w-auto">
 <div className="rounded-2xl bg-teal-50 px-4 py-3 text-center">
 <div className="flex items-center justify-center gap-1 text-base font-black text-teal-700">
 <Zap className="h-4 w-4 fill-teal-500" /> {stats.xp}
 </div>
 <div className="text-[10px] font-extrabold uppercase text-[#64748B]">XP</div>
 </div>
 <div className="rounded-2xl bg-[#FFF8EB] px-4 py-3 text-center">
 <div className="flex items-center justify-center gap-1 text-base font-black text-[#D97706]">
 <Flame className="h-4 w-4 fill-[#f59e0b]" /> {stats.streak}
 </div>
 <div className="text-[10px] font-extrabold uppercase text-[#64748B]">Streak</div>
 </div>
 <button
 type="button"
 onClick={onGoToAchievements}
 className="rounded-2xl bg-emerald-50 px-4 py-3 text-center transition hover:brightness-95"
 >
 <div className="flex items-center justify-center gap-1 text-base font-black text-emerald-700">
 <Award className="h-4 w-4" /> {stats.completedTracks}/{totalTracks}
 </div>
 <div className="text-[10px] font-extrabold uppercase text-[#64748B]">Sertifikat</div>
 </button>
 </div>
 </div>
 </div>

 <ActivityHeatmap dailyHistory={stats.dailyHistory} currentStreak={stats.streak} />

 <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#E2E8F0] bg-white p-5">
 <div>
 <h3 className="text-sm font-black text-[#1E293B]">Backup Data &amp; Kartu Pencapaian</h3>
 <p className="text-xs font-semibold text-[#64748B]">
 Ekspor/impor progres sebagai JSON atau unduh gambar ringkasan belajar PNG.
 </p>
 </div>
 <div className="flex flex-wrap items-center gap-2">
 <button
 type="button"
 onClick={handleDownloadShareCard}
 className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-black text-white transition hover:bg-teal-700"
 >
 <ImageDown className="h-3.5 w-3.5" /> Unduh Kartu PNG
 </button>
 <button
 type="button"
 onClick={handleExportBackup}
 className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-bold text-[#1E293B] transition hover:border-teal-400"
 >
 <Download className="h-3.5 w-3.5" /> Ekspor JSON
 </button>
 {onImportProgress && (
 <>
 <button
 type="button"
 onClick={() => importInputRef.current?.click()}
 className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-bold text-[#1E293B] transition hover:border-teal-400"
 >
 <Upload className="h-3.5 w-3.5" /> Impor JSON
 </button>
 <input
 ref={importInputRef}
 type="file"
 accept="application/json,.json"
 onChange={handleImportBackup}
 className="hidden"
 />
 </>
 )}
 </div>
 </div>

 <div className="grid gap-6 lg:grid-cols-2">
 <form
 onSubmit={handleSaveProfile}
 className="rounded-3xl border border-[#E2E8F0] bg-white p-6"
 >
 <h3 className="mb-4 flex items-center gap-2 text-lg font-black text-[#1E293B]">
 <User className="h-5 w-5 text-teal-700" /> Data Diri & Target Belajar
 </h3>

 <div className="space-y-4">
 <div>
 <label className="mb-1.5 block text-xs font-extrabold text-[#64748B]">
 Nama Lengkap (tercetak di sertifikat)
 </label>
 <input
 type="text"
 value={name}
 onChange={(e) => setName(e.target.value)}
 placeholder="Mis. Nadia Pratama"
 className="w-full rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-bold text-[#1E293B] outline-none focus:border-teal-500 focus:bg-white"
 />
 </div>

 <div>
 <label className="mb-1.5 block text-xs font-extrabold text-[#64748B]">
 Jenjang Pendidikan / Status
 </label>
 <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
 {EDUCATION_OPTIONS.map((opt) => (
 <button
 key={opt}
 type="button"
 onClick={() => setEdu(opt)}
 className={`rounded-xl border-2 px-3 py-2 text-xs font-extrabold transition ${
 edu === opt
 ? 'border-teal-600 bg-teal-50 text-teal-700'
 : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#CBD5E1]'
 }`}
 >
 {opt}
 </button>
 ))}
 </div>
 </div>

 <div>
 <label className="mb-1.5 block text-xs font-extrabold text-[#64748B]">
 Target Harian XP
 </label>
 <div className="grid grid-cols-3 gap-2">
 {GOAL_OPTIONS.map((opt) => (
 <button
 key={opt.value}
 type="button"
 onClick={() => onUpdateProfile({ dailyGoal: opt.value })}
 className={`rounded-xl border-2 px-2 py-2 text-center transition ${
 stats.dailyGoal === opt.value
 ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
 : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
 }`}
 >
 <div className="text-xs font-black">{opt.label}</div>
 <div className="text-[10px] font-bold opacity-80">{opt.desc}</div>
 </button>
 ))}
 </div>
 </div>

 <div>
 <label className="mb-1.5 block text-xs font-extrabold text-[#64748B]">
 Bio Singkat / Tujuan Belajar
 </label>
 <textarea
 rows={2}
 value={bio}
 onChange={(e) => setBio(e.target.value)}
 placeholder="Mis. Ingin jadi Full-Stack Developer tahun ini."
 className="w-full resize-none rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-[#1E293B] outline-none focus:border-teal-500 focus:bg-white"
 />
 </div>

 <button
 type="submit"
 disabled={savingProfile}
 className="flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-600 py-3 text-xs font-black uppercase tracking-wide text-white transition hover:bg-teal-700 disabled:opacity-50"
 >
 <Save className="h-4 w-4" />
 {savingProfile ? 'Menyimpan...' : 'Simpan Perubahan Profil'}
 </button>
 </div>
 </form>

 <div className="space-y-6">
 <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6">
 <h3 className="mb-4 flex items-center gap-2 text-lg font-black text-[#1E293B]">
 <KeyRound className="h-5 w-5 text-amber-600" /> Akun & Keamanan
 </h3>

 {!userEmail ? (
 <div className="space-y-4">
 <p className="text-sm font-semibold leading-relaxed text-[#64748B]">
 Kamu saat ini berada di mode tamu. Daftar atau masuk akun agar bisa mengubah
 email, password, dan menyinkronkan progres secara otomatis selamanya.
 </p>
 <div className="flex flex-wrap gap-2">
 <button
 type="button"
 onClick={() => onOpenAuth('register')}
 className="rounded-2xl bg-teal-600 px-5 py-2.5 text-xs font-black uppercase text-white"
 >
 Daftar Gratis
 </button>
 <button
 type="button"
 onClick={() => onOpenAuth('login')}
 className="rounded-2xl border border-[#E2E8F0] bg-white px-5 py-2.5 text-xs font-black uppercase text-[#334155]"
 >
 Masuk
 </button>
 </div>
 </div>
 ) : (
 <div className="space-y-5">
 <form onSubmit={handleUpdateEmail} className="space-y-2.5">
 <label className="flex items-center gap-1.5 text-xs font-extrabold text-[#64748B]">
 <Mail className="h-3.5 w-3.5" /> Ganti Email
 </label>
 <div className="flex gap-2">
 <input
 type="email"
 value={newEmail}
 onChange={(e) => setNewEmail(e.target.value)}
 className="min-w-0 flex-1 rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-bold text-[#1E293B] outline-none focus:border-teal-500 focus:bg-white"
 />
 <button
 type="submit"
 disabled={savingCreds}
 className="shrink-0 rounded-xl border-b-2 border-teal-600 bg-teal-600 px-4 py-2 text-xs font-black text-white disabled:opacity-50"
 >
 Ubah
 </button>
 </div>
 </form>

 <div className="h-px bg-[#E2E8F0]" />

 <form onSubmit={handleUpdatePassword} className="space-y-3">
 <label className="block text-xs font-extrabold text-[#64748B]">
 Ganti Password Baru
 </label>
 <input
 type="password"
 minLength={6}
 value={newPassword}
 onChange={(e) => setNewPassword(e.target.value)}
 placeholder="Password baru (min. 6 karakter)"
 className="w-full rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm font-bold text-[#1E293B] outline-none focus:border-teal-500 focus:bg-white"
 />
 <input
 type="password"
 minLength={6}
 value={confirmPassword}
 onChange={(e) => setConfirmPassword(e.target.value)}
 placeholder="Ulangi password baru"
 className="w-full rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm font-bold text-[#1E293B] outline-none focus:border-teal-500 focus:bg-white"
 />
 <button
 type="submit"
 disabled={savingCreds || !newPassword}
 className="inline-flex items-center gap-1.5 rounded-xl border-b-2 border-[#D97706] bg-amber-500 px-4 py-2 text-xs font-black text-white disabled:opacity-50"
 >
 <CheckCircle2 className="h-3.5 w-3.5" /> Perbarui Password
 </button>
 </form>

 <div className="h-px bg-[#E2E8F0]" />

 <button
 type="button"
 onClick={onSignOut}
 className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#FFC1C1] bg-[#FFF0F0] py-2.5 text-xs font-black uppercase tracking-wide text-[#DC2626] transition hover:bg-[#FFE2E2]"
 >
 <LogOut className="h-4 w-4" /> Keluar dari Akun
 </button>
 </div>
 )}
 </div>
 </div>
 </div>
 </section>
 );
}

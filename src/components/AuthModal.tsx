import { useEffect, useState } from 'react';
import {
 ArrowLeft,
 CheckCircle2,
 Cloud,
 CloudOff,
 Eye,
 EyeOff,
 GraduationCap,
 KeyRound,
 Lock,
 LogIn,
 Mail,
 MailCheck,
 RefreshCw,
 ShieldCheck,
 User,
 UserPlus,
 X,
} from 'lucide-react';
import type { EducationLevel } from '../data/types';
import {
 finishPasswordRecovery,
 isCloudConfigured,
 resendSignupConfirmation,
 sendPasswordResetLink,
 supabase,
} from '../lib/supabase';
import { validateEmailAddress } from '../utils/email';
import { GoSchoolLogo } from './GoSchoolLogo';

export interface AuthUserMeta {
 fullName?: string;
 educationLevel?: EducationLevel;
}

export type AuthModalMode = 'login' | 'register' | 'recovery';

interface AuthModalProps {
 open: boolean;
 initialMode?: AuthModalMode;
 userEmail: string | null;
 onClose: () => void;
 onAuthSuccess: (
 userId: string,
 email: string,
 meta: AuthUserMeta | undefined,
 isNewAccount: boolean,
 ) => void;
 onOpenProfile?: () => void;
}

type AuthStep =
 | 'login'
 | 'register'
 | 'check_email_signup'
 | 'forgot'
 | 'check_email_reset'
 | 'recovery';

const EDUCATION_OPTIONS: { value: EducationLevel; label: string; hint: string }[] = [
 { value: 'SD', label: 'SD', hint: 'Sekolah Dasar' },
 { value: 'SMP', label: 'SMP', hint: 'Menengah Pertama' },
 { value: 'SMA / SMK', label: 'SMA / SMK', hint: 'Menengah Atas / Kejuruan' },
 { value: 'Kuliah', label: 'Kuliah', hint: 'Mahasiswa / Akademisi' },
 { value: 'Sudah Bekerja', label: 'Sudah Bekerja', hint: 'Profesional / Umum' },
];

export function AuthModal({
 open,
 initialMode = 'login',
 onClose,
 onAuthSuccess,
}: AuthModalProps) {
 const [step, setStep] = useState<AuthStep>(initialMode);
 const [fullName, setFullName] = useState('');
 const [educationLevel, setEducationLevel] = useState<EducationLevel>('SMA / SMK');
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [confirmPassword, setConfirmPassword] = useState('');
 const [showPassword, setShowPassword] = useState(false);
 const [loading, setLoading] = useState(false);
 const [cooldown, setCooldown] = useState(0);
 const [errorMsg, setErrorMsg] = useState<string | null>(null);
 const [infoMsg, setInfoMsg] = useState<string | null>(null);

 useEffect(() => {
 if (open) {
 setStep(initialMode);
 setErrorMsg(null);
 setInfoMsg(null);
 setConfirmPassword('');
 }
 }, [open, initialMode]);

 useEffect(() => {
 if (!open) return;
 const onKey = (e: KeyboardEvent) => {
 if (e.key === 'Escape') onClose();
 };
 window.addEventListener('keydown', onKey);
 return () => window.removeEventListener('keydown', onKey);
 }, [open, onClose]);

 useEffect(() => {
 if (cooldown <= 0) return;
 const timer = window.setTimeout(() => setCooldown((c) => c - 1), 1000);
 return () => window.clearTimeout(timer);
 }, [cooldown]);

 if (!open) return null;

 const switchStep = (next: AuthStep) => {
 setStep(next);
 setErrorMsg(null);
 setInfoMsg(null);
 };

 const handleSubmit = async (e: React.FormEvent) => {
 e.preventDefault();
 if (!supabase) return;
 setErrorMsg(null);
 setInfoMsg(null);

 if (step === 'forgot') {
 const check = validateEmailAddress(email);
 if (!check.ok) {
 setErrorMsg(check.error ?? 'Email tidak valid.');
 return;
 }
 setLoading(true);
 try {
 const res = await sendPasswordResetLink(check.clean);
 if (!res.ok) {
 setErrorMsg(
 res.error?.toLowerCase().includes('rate')
 ? 'Terlalu sering meminta link reset. Tunggu sebentar lalu coba lagi.'
 : (res.error ?? 'Gagal mengirim link reset password.'),
 );
 return;
 }
 setEmail(check.clean);
 setCooldown(30);
 setStep('check_email_reset');
 } finally {
 setLoading(false);
 }
 return;
 }

 if (step === 'recovery') {
 if (password.length < 6) {
 setErrorMsg('Password baru minimal 6 karakter.');
 return;
 }
 if (password !== confirmPassword) {
 setErrorMsg('Konfirmasi password baru tidak cocok.');
 return;
 }
 setLoading(true);
 try {
 const res = await finishPasswordRecovery(password);
 if (!res.ok) {
 setErrorMsg(res.error ?? 'Gagal menyimpan password baru.');
 return;
 }
 setPassword('');
 setConfirmPassword('');
 setInfoMsg('Password berhasil diubah! Silakan masuk menggunakan password barumu.');
 setStep('login');
 } finally {
 setLoading(false);
 }
 return;
 }

 const emailCheck = validateEmailAddress(email);
 if (!emailCheck.ok) {
 setErrorMsg(emailCheck.error ?? 'Email tidak valid.');
 return;
 }

 if (step === 'register' && fullName.trim().length < 2) {
 setErrorMsg('Isi nama lengkap minimal 2 karakter (akan tampil di sertifikatmu).');
 return;
 }

 if (password.length < 6) {
 setErrorMsg('Password minimal 6 karakter.');
 return;
 }

 setLoading(true);
 try {
 if (step === 'login') {
 const { data, error } = await supabase.auth.signInWithPassword({
 email: emailCheck.clean,
 password,
 });
 if (error) {
 setErrorMsg(
 error.message.toLowerCase().includes('invalid login')
 ? 'Email tidak ditemukan atau password salah. Cek kembali.'
 : error.message.toLowerCase().includes('email not confirmed')
 ? 'Email belum diverifikasi. Buka kotak masuk / spam Gmail lalu klik tombol "Confirm email address".'
 : error.message,
 );
 return;
 }
 if (data.user) {
 const meta = data.user.user_metadata as
 | { full_name?: string; education_level?: EducationLevel }
 | undefined;
 onAuthSuccess(
 data.user.id,
 data.user.email ?? emailCheck.clean,
 {
 fullName: meta?.full_name,
 educationLevel: meta?.education_level,
 },
 false,
 );
 setPassword('');
 onClose();
 }
 } else {
 const cleanName = fullName.trim();
 const { data, error } = await supabase.auth.signUp({
 email: emailCheck.clean,
 password,
 options: {
 emailRedirectTo:
 typeof window !== 'undefined' ? window.location.origin : undefined,
 data: {
 full_name: cleanName,
 education_level: educationLevel,
 },
 },
 });
 if (error) {
 setErrorMsg(
 error.message.toLowerCase().includes('already registered')
 ? 'Email ini sudah terdaftar. Silakan pindah ke tab Masuk.'
 : error.message,
 );
 return;
 }
 if (data.session && data.user) {
 onAuthSuccess(
 data.user.id,
 data.user.email ?? emailCheck.clean,
 {
 fullName: cleanName,
 educationLevel,
 },
 true,
 );
 setPassword('');
 onClose();
 } else {
 setEmail(emailCheck.clean);
 setPassword('');
 setCooldown(30);
 setStep('check_email_signup');
 }
 }
 } finally {
 setLoading(false);
 }
 };

 const handleResendEmail = async () => {
 if (cooldown > 0) return;
 setErrorMsg(null);
 setInfoMsg(null);
 setLoading(true);
 try {
 const res =
 step === 'check_email_signup'
 ? await resendSignupConfirmation(email)
 : await sendPasswordResetLink(email);
 if (!res.ok) {
 setErrorMsg(res.error ?? 'Gagal mengirim ulang email.');
 return;
 }
 setCooldown(30);
 setInfoMsg(`Email baru sudah dikirim ke ${email}. Cek Kotak Masuk atau folder Spam.`);
 } finally {
 setLoading(false);
 }
 };

 const isAuthTabView = step === 'login' || step === 'register';
 const isCheckEmailView = step === 'check_email_signup' || step === 'check_email_reset';

 const headingText =
 step === 'login'
 ? 'Masuk Akun'
 : step === 'register'
 ? 'Daftar Akun Baru'
 : step === 'check_email_signup'
 ? 'Cek Kotak Masuk Email'
 : step === 'forgot'
 ? 'Lupa Password'
 : step === 'check_email_reset'
 ? 'Link Reset Terkirim'
 : 'Buat Password Baru';

 return (
 <div
 className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
 onClick={onClose}
 >
 <div
 role="dialog"
 aria-modal="true"
 aria-label="Masuk atau Daftar Akun GoSchool"
 className="animate-pop relative grid w-full max-w-3xl overflow-hidden rounded-3xl border-2 border-[#E2E8F0] bg-white shadow-2xl md:grid-cols-[270px_1fr]"
 onClick={(e) => e.stopPropagation()}
 >
 <div className="relative hidden flex-col justify-between bg-gradient-to-br from-[#0F766E] via-[#0D9488] to-[#0284C7] p-7 text-white md:flex">
 <div>
 <div className="flex items-center gap-2.5">
 <GoSchoolLogo size={42} className="drop-shadow" />
 <div>
 <div className="text-lg font-black tracking-tight">GoSchool</div>
 <div className="-mt-0.5 text-[11px] font-bold text-white/80">
 Belajar Coding Seru
 </div>
 </div>
 </div>

 <h2 className="mt-8 text-2xl font-black leading-tight">
 {step === 'login'
 ? 'Selamat datang kembali!'
 : step === 'register'
 ? 'Mulai perjalanan codingmu.'
 : isCheckEmailView
 ? 'Tinggal satu klik lagi!'
 : 'Pulihkan akses akunmu.'}
 </h2>
 <p className="mt-2 text-xs font-semibold leading-relaxed text-white/85">
 {step === 'login'
 ? 'Lanjutkan modul, streak harian, dan sertifikat dari perangkat mana saja.'
 : step === 'register'
 ? 'Gunakan email aktif (mis. Gmail) untuk konfirmasi akun dan reset password yang aman.'
 : isCheckEmailView
 ? 'Buka email yang baru kami kirim lalu klik tombol konfirmasinya agar bisa langsung lanjut.'
 : 'Masukkan password baru yang kuat untuk kembali belajar di GoSchool.'}
 </p>
 </div>

 <ul className="mt-8 space-y-2.5 text-xs font-bold text-white/90">
 <li className="flex items-center gap-2">
 <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A7F3D0]" />
 Sinkron otomatis 24/7 di cloud
 </li>
 <li className="flex items-center gap-2">
 <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A7F3D0]" />
 Tetap login otomatis di browser ini
 </li>
 <li className="flex items-center gap-2">
 <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A7F3D0]" />
 Verifikasi email resmi Supabase
 </li>
 <li className="flex items-center gap-2">
 <ShieldCheck className="h-4 w-4 shrink-0 text-[#A7F3D0]" />
 Tanpa batasan nyawa belajar
 </li>
 </ul>
 </div>

 <div className="p-6 sm:p-8">
 <div className="mb-5 flex items-center justify-between">
 <div className="flex items-center gap-2">
 {!isAuthTabView && step !== 'recovery' ? (
 <button
 type="button"
 onClick={() => switchStep('login')}
 aria-label="Kembali ke Login"
 className="flex h-8 w-8 items-center justify-center rounded-xl text-[#64748B] hover:bg-[#F1F5F9]"
 >
 <ArrowLeft className="h-4 w-4" />
 </button>
 ) : isCloudConfigured ? (
 <Cloud className="h-5 w-5 text-[#0EA5E9]" />
 ) : (
 <CloudOff className="h-5 w-5 text-[#94A3B8]" />
 )}
 <h2 className="text-xl font-black text-[#1E293B]">{headingText}</h2>
 </div>
 <button
 type="button"
 onClick={onClose}
 aria-label="Tutup"
 className="flex h-9 w-9 items-center justify-center rounded-xl text-[#64748B] transition hover:bg-[#F1F5F9]"
 >
 <X className="h-4 w-4" />
 </button>
 </div>

 {!isCloudConfigured ? (
 <div className="space-y-3 text-sm text-[#475569]">
 <div className="rounded-2xl border-2 border-[#FFE4B5] bg-[#FFF8EB] p-4 font-semibold text-[#92400E]">
 Koneksi Supabase belum terdeteksi di environment ini. Hubungkan
 <code> VITE_SUPABASE_URL</code> dan <code>VITE_SUPABASE_ANON_KEY</code> agar
 fitur login dan sinkronisasi cloud aktif penuh.
 </div>
 <p className="text-xs font-semibold text-[#64748B]">
 Sementara itu progresmu tetap tersimpan otomatis di browser ini.
 </p>
 </div>
 ) : isCheckEmailView ? (
 <div className="space-y-4">
 {errorMsg && (
 <div className="rounded-2xl border-2 border-[#FFC1C1] bg-[#FFF0F0] px-3.5 py-2.5 text-xs font-bold text-[#B91C1C]">
 {errorMsg}
 </div>
 )}
 {infoMsg && (
 <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-800">
 {infoMsg}
 </div>
 )}

 <div className="rounded-3xl border-2 border-[#84D8FF] bg-teal-50 p-5 text-center">
 <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-sm">
 <MailCheck className="h-7 w-7" />
 </div>
 <h3 className="text-base font-black text-[#1E293B]">
 {step === 'check_email_signup'
 ? 'Verifikasi akunmu di Gmail'
 : 'Buka link reset di Gmail'}
 </h3>
 <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#475569]">
 Kami telah mengirim email ke{' '}
 <strong className="text-[#0284C7]">{email}</strong>.{' '}
 {step === 'check_email_signup'
 ? 'Klik tombol "Confirm email address" di dalam email untuk mengaktifkan akunmu.'
 : 'Klik link reset password di dalam email tersebut untuk membuat password baru.'}
 </p>
 </div>

 <div className="flex flex-col gap-2.5 sm:flex-row">
 <button
 type="button"
 onClick={handleResendEmail}
 disabled={cooldown > 0 || loading}
 className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-black text-[#334155] transition hover:bg-[#F8FAFC] disabled:opacity-55"
 >
 <RefreshCw className="h-3.5 w-3.5" />
 {cooldown > 0 ? `Kirim Ulang (${cooldown}d)` : 'Kirim Ulang Email'}
 </button>
 <button
 type="button"
 onClick={() => switchStep('login')}
 className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-teal-600 py-2.5 text-xs font-black text-white transition hover:bg-teal-700"
 >
 <LogIn className="h-3.5 w-3.5" /> Kembali ke Masuk
 </button>
 </div>

 <p className="text-center text-[11px] font-semibold text-[#94A3B8]">
 Tidak terlihat di Kotak Masuk? Cek folder Spam atau tab Promosi.
 </p>
 </div>
 ) : (
 <form onSubmit={handleSubmit} className="space-y-4">
 {isAuthTabView && (
 <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[#F1F5F9] p-1">
 <button
 type="button"
 onClick={() => switchStep('login')}
 className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-black transition ${
 step === 'login'
 ? 'bg-white text-[#0284C7] shadow-sm'
 : 'text-[#64748B] hover:text-[#334155]'
 }`}
 >
 <LogIn className="h-3.5 w-3.5" /> Masuk
 </button>
 <button
 type="button"
 onClick={() => switchStep('register')}
 className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-black transition ${
 step === 'register'
 ? 'bg-white text-[#0284C7] shadow-sm'
 : 'text-[#64748B] hover:text-[#334155]'
 }`}
 >
 <UserPlus className="h-3.5 w-3.5" /> Daftar Baru
 </button>
 </div>
 )}

 {errorMsg && (
 <div className="rounded-2xl border-2 border-[#FFC1C1] bg-[#FFF0F0] px-3.5 py-2.5 text-xs font-bold text-[#B91C1C]">
 {errorMsg}
 </div>
 )}
 {infoMsg && (
 <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-800">
 {infoMsg}
 </div>
 )}

 {step === 'register' && (
 <>
 <div>
 <label className="mb-1.5 block text-xs font-extrabold text-[#475569]">
 Nama Lengkap <span className="text-[#FF4B4B]">*</span>
 </label>
 <div className="relative">
 <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
 <input
 type="text"
 required
 value={fullName}
 onChange={(e) => setFullName(e.target.value)}
 placeholder="Contoh: Nadia Pratama"
 className="w-full rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm font-bold text-[#1E293B] outline-none transition focus:border-[#0EA5E9] focus:bg-white"
 />
 </div>
 </div>

 <div>
 <label className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-[#475569]">
 <GraduationCap className="h-3.5 w-3.5 text-[#0D9488]" />
 Jenjang / Status Saat Ini <span className="text-[#FF4B4B]">*</span>
 </label>
 <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
 {EDUCATION_OPTIONS.map((opt) => {
 const active = educationLevel === opt.value;
 return (
 <button
 key={opt.value}
 type="button"
 onClick={() => setEducationLevel(opt.value)}
 title={opt.hint}
 className={`rounded-xl border-2 px-2.5 py-2 text-center text-xs font-extrabold transition ${
 active
 ? 'border-[#0EA5E9] bg-teal-50 text-[#0284C7]'
 : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#CBD5E1]'
 }`}
 >
 {opt.label}
 </button>
 );
 })}
 </div>
 </div>
 </>
 )}

 {(step === 'login' || step === 'register' || step === 'forgot') && (
 <div>
 <label className="mb-1.5 block text-xs font-extrabold text-[#475569]">
 Email Aktif <span className="text-[#FF4B4B]">*</span>
 </label>
 <div className="relative">
 <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
 <input
 type="email"
 required
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 placeholder="nama@gmail.com"
 autoComplete="email"
 className="w-full rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm font-bold text-[#1E293B] outline-none transition focus:border-[#0EA5E9] focus:bg-white"
 />
 </div>
 {step === 'register' && (
 <p className="mt-1 text-[11px] font-semibold text-[#94A3B8]">
 Wajib email asli aktif agar bisa klik link verifikasi & reset password.
 </p>
 )}
 </div>
 )}

 {(step === 'login' || step === 'register' || step === 'recovery') && (
 <div>
 <div className="mb-1.5 flex items-center justify-between">
 <label className="text-xs font-extrabold text-[#475569]">
 {step === 'recovery' ? 'Password Baru' : 'Password'}{' '}
 <span className="text-[#94A3B8]">(min. 6 karakter)</span>
 </label>
 {step === 'login' && (
 <button
 type="button"
 onClick={() => switchStep('forgot')}
 className="text-[11px] font-extrabold text-[#0284C7] hover:underline"
 >
 Lupa password?
 </button>
 )}
 </div>
 <div className="relative">
 <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
 <input
 type={showPassword ? 'text' : 'password'}
 required
 minLength={6}
 value={password}
 onChange={(e) => setPassword(e.target.value)}
 placeholder="Minimal 6 karakter"
 autoComplete={step === 'login' ? 'current-password' : 'new-password'}
 className="w-full rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] py-2.5 pl-10 pr-10 text-sm font-bold text-[#1E293B] outline-none transition focus:border-[#0EA5E9] focus:bg-white"
 />
 <button
 type="button"
 onClick={() => setShowPassword((v) => !v)}
 aria-label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
 className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#475569]"
 >
 {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
 </button>
 </div>
 </div>
 )}

 {step === 'recovery' && (
 <div>
 <label className="mb-1.5 block text-xs font-extrabold text-[#475569]">
 Ulangi Password Baru
 </label>
 <div className="relative">
 <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
 <input
 type={showPassword ? 'text' : 'password'}
 required
 minLength={6}
 value={confirmPassword}
 onChange={(e) => setConfirmPassword(e.target.value)}
 placeholder="Ulangi password baru"
 autoComplete="new-password"
 className="w-full rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm font-bold text-[#1E293B] outline-none transition focus:border-[#0EA5E9] focus:bg-white"
 />
 </div>
 </div>
 )}

 <button
 type="submit"
 disabled={loading}
 className="flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-600 py-3 text-sm font-black uppercase tracking-wide text-white transition hover:bg-teal-700 active:translate-y-0.5 disabled:opacity-55"
 >
 {step === 'login' && (
 <>
 <LogIn className="h-4 w-4" />
 {loading ? 'Memproses...' : 'Masuk Sekarang'}
 </>
 )}
 {step === 'register' && (
 <>
 <UserPlus className="h-4 w-4" />
 {loading ? 'Membuat Akun...' : 'Daftar Gratis'}
 </>
 )}
 {step === 'forgot' && (
 <>
 <Mail className="h-4 w-4" />
 {loading ? 'Mengirim Link...' : 'Kirim Link Reset Password'}
 </>
 )}
 {step === 'recovery' && (
 <>
 <KeyRound className="h-4 w-4" />
 {loading ? 'Menyimpan...' : 'Simpan Password Baru'}
 </>
 )}
 </button>

 <p className="text-center text-[11px] font-semibold text-[#94A3B8]">
 {step === 'login'
 ? 'Sekali masuk, browser ini otomatis login lagi di kunjungan berikutnya.'
 : step === 'register'
 ? 'Email palsu/sementara ditolak otomatis. Link konfirmasi dikirim ke Gmail aktifmu.'
 : 'Kami akan mengirim link reset password resmi ke Gmail terdaftar.'}
 </p>
 </form>
 )}
 </div>
 </div>
 </div>
 );
}

import { useEffect, useRef, useState } from 'react';
import {
 BookMarked,
 BookOpen,
 ChevronDown,
 Cloud,
 CloudOff,
 Download,
 Flame,
 FlaskConical,
 Grid,
 Home,
 Loader2,
 LogIn,
 LogOut,
 Map,
 Moon,
 Search,
 ShieldCheck,
 Sun,
 Trophy,
 User,
 Volume2,
 VolumeX,
 WifiOff,
 Zap,
} from 'lucide-react';
import { GoSchoolLogo } from './GoSchoolLogo';

export type NavTab =
 | 'home'
 | 'docs'
 | 'path'
 | 'catalog'
 | 'lab'
 | 'cheatsheet'
 | 'achievements'
 | 'profile';

interface TopNavProps {
 activeTab: NavTab;
 onChangeTab: (tab: NavTab) => void;
 streak: number;
 xp: number;
 totalTracks: number;
 totalLessons: number;
 soundEnabled: boolean;
 darkMode: boolean;
 userEmail: string | null;
 syncStatus?: 'idle' | 'syncing' | 'synced' | 'error';
 displayName: string;
 avatarUrl: string;
 onToggleSound: () => void;
 onToggleDarkMode: () => void;
 onOpenSearch: () => void;
 onOpenVerifyCert?: () => void;
 onOpenAuth: (mode?: 'login' | 'register') => void;
 onSignOut: () => void;
}

export function TopNav({
 activeTab,
 onChangeTab,
 streak,
 xp,
 totalTracks,
 totalLessons,
 soundEnabled,
 darkMode,
 userEmail,
 syncStatus = 'idle',
 displayName,
 avatarUrl,
 onToggleSound,
 onToggleDarkMode,
 onOpenSearch,
 onOpenVerifyCert,
 onOpenAuth,
 onSignOut,
}: TopNavProps) {
 const [menuOpen, setMenuOpen] = useState(false);
 const [isOnline, setIsOnline] = useState(
 typeof navigator !== 'undefined' ? navigator.onLine : true,
 );
 const [installPrompt, setInstallPrompt] = useState<{
 prompt: () => Promise<void>;
 userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
 } | null>(null);
 const menuRef = useRef<HTMLDivElement>(null);

 useEffect(() => {
 const onOutside = (e: MouseEvent) => {
 if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
 setMenuOpen(false);
 }
 };
 const onKey = (e: KeyboardEvent) => {
 if (e.key === 'Escape') setMenuOpen(false);
 };
 const onOnline = () => setIsOnline(true);
 const onOffline = () => setIsOnline(false);
 const onBeforeInstall = (e: Event) => {
 e.preventDefault();
 setInstallPrompt(
 e as unknown as {
 prompt: () => Promise<void>;
 userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
 },
 );
 };

 document.addEventListener('mousedown', onOutside);
 window.addEventListener('keydown', onKey);
 window.addEventListener('online', onOnline);
 window.addEventListener('offline', onOffline);
 window.addEventListener('beforeinstallprompt', onBeforeInstall);
 return () => {
 document.removeEventListener('mousedown', onOutside);
 window.removeEventListener('keydown', onKey);
 window.removeEventListener('online', onOnline);
 window.removeEventListener('offline', onOffline);
 window.removeEventListener('beforeinstallprompt', onBeforeInstall);
 };
 }, []);

 const handleInstallClick = async () => {
 if (!installPrompt) return;
 await installPrompt.prompt();
 const res = await installPrompt.userChoice.catch(() => null);
 if (res?.outcome === 'accepted') {
 setInstallPrompt(null);
 }
 };

 const desktopNavItems: { id: NavTab; label: string; icon: typeof Map }[] = [
 { id: 'home', label: 'Beranda', icon: Home },
 { id: 'docs', label: 'Materi', icon: BookOpen },
 { id: 'path', label: 'Peta', icon: Map },
 { id: 'catalog', label: 'Bahasa', icon: Grid },
 { id: 'lab', label: 'Lab', icon: FlaskConical },
 { id: 'cheatsheet', label: 'Referensi', icon: BookMarked },
 { id: 'achievements', label: 'Pencapaian', icon: Trophy },
 ];

 const mobileNavItems: { id: NavTab; label: string; icon: typeof Map }[] = [
 { id: 'home', label: 'Beranda', icon: Home },
 { id: 'docs', label: 'Materi', icon: BookOpen },
 { id: 'path', label: 'Peta', icon: Map },
 { id: 'lab', label: 'Lab', icon: FlaskConical },
 { id: 'achievements', label: 'Progres', icon: Trophy },
 ];

 const shortName = (displayName.trim() || userEmail?.split('@')[0] || 'Akun').split(/\s+/)[0];
 const initials = (displayName.trim() || userEmail || 'GS')
 .split(/\s+/)
 .slice(0, 2)
 .map((s) => s[0]?.toUpperCase() ?? '')
 .join('');

 return (
 <>
 <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
 <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-3 px-4 sm:px-6">
 {/* Brand */}
 <button
 type="button"
 onClick={() => onChangeTab('home')}
 className="flex shrink-0 items-center gap-2.5 text-left transition hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
 >
 <GoSchoolLogo size={34} className="shrink-0" />
 <div className="hidden sm:block">
 <div className="text-[15px] font-black leading-none tracking-tight text-slate-900">
 GoSchool
 </div>
 <div className="mt-0.5 text-[10px] font-semibold text-slate-500">
 {totalTracks} jalur • {totalLessons} modul
 </div>
 </div>
 </button>

 {/* Desktop Navigation */}
 <nav
 aria-label="Navigasi utama"
 className="hidden items-center gap-1 rounded-2xl border border-slate-200/70 bg-slate-50/80 p-1 lg:flex"
 >
 {desktopNavItems.map((item) => {
 const Icon = item.icon;
 const active = activeTab === item.id;
 return (
 <button
 key={item.id}
 type="button"
 onClick={() => onChangeTab(item.id)}
 className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
 active
 ? 'bg-white text-teal-700 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
 : 'text-slate-600 hover:text-slate-900'
 }`}
 >
 <Icon className="h-3.5 w-3.5" />
 <span>{item.label}</span>
 </button>
 );
 })}
 </nav>

 {/* Right Controls */}
 <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
 {userEmail && isOnline && syncStatus !== 'idle' && (
 <div
 title={
 syncStatus === 'syncing'
 ? 'Menyinkronkan progres ke cloud...'
 : syncStatus === 'error'
 ? 'Gagal sinkronisasi ke cloud (tersimpan sementara)'
 : 'Progres tersimpan di cloud'
 }
 className={`hidden h-9 w-9 items-center justify-center rounded-xl border sm:flex ${
 syncStatus === 'error'
 ? 'border-rose-200 bg-rose-50 text-rose-600'
 : syncStatus === 'syncing'
 ? 'border-sky-200 bg-sky-50 text-sky-600'
 : 'border-emerald-200 bg-emerald-50 text-emerald-600'
 }`}
 >
 {syncStatus === 'syncing' ? (
 <Loader2 className="h-4 w-4 animate-spin" />
 ) : syncStatus === 'error' ? (
 <CloudOff className="h-4 w-4" />
 ) : (
 <Cloud className="h-4 w-4" />
 )}
 </div>
 )}

 {!isOnline && (
 <div
 title="Koneksi terputus — perubahan disimpan sementara di browser"
 className="inline-flex h-9 items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-2.5 text-[11px] font-bold text-rose-600"
 >
 <WifiOff className="h-3.5 w-3.5" />
 <span className="hidden sm:inline">Offline</span>
 </div>
 )}

 {installPrompt && (
 <button
 type="button"
 onClick={handleInstallClick}
 title="Pasang aplikasi GoSchool"
 aria-label="Pasang aplikasi GoSchool"
 className="hidden h-9 w-9 items-center justify-center rounded-xl border border-teal-200 bg-teal-50 text-teal-700 transition hover:bg-teal-100 sm:flex"
 >
 <Download className="h-4 w-4" />
 </button>
 )}

 <button
 type="button"
 onClick={onOpenSearch}
 title="Cari materi (Ctrl+K)"
 aria-label="Cari materi"
 className="flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-500 transition hover:border-slate-300 hover:bg-white hover:text-slate-800 xl:w-44 xl:justify-between"
 >
 <span className="inline-flex items-center gap-1.5">
 <Search className="h-3.5 w-3.5" />
 <span className="hidden xl:inline">Cari materi...</span>
 </span>
 <kbd className="hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-bold text-slate-400 xl:inline">
 ⌘K
 </kbd>
 </button>

 <div
 title="Streak harian"
 className="hidden h-9 items-center gap-1 rounded-xl border border-amber-200/80 bg-amber-50 px-2.5 text-xs font-bold text-amber-700 sm:flex"
 >
 <Flame className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
 <span>{streak}</span>
 </div>

 <div
 title="Total XP"
 className="hidden h-9 items-center gap-1 rounded-xl border border-sky-200/80 bg-sky-50 px-2.5 text-xs font-bold text-sky-700 md:flex"
 >
 <Zap className="h-3.5 w-3.5 fill-sky-500 text-sky-500" />
 <span>{xp}</span>
 </div>

 <button
 type="button"
 onClick={onToggleDarkMode}
 title={darkMode ? 'Mode terang' : 'Mode gelap'}
 aria-label={darkMode ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
 className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
 >
 {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
 </button>

 {/* Account / Login */}
 <div className="relative" ref={menuRef}>
 {userEmail ? (
 <button
 type="button"
 onClick={() => setMenuOpen((v) => !v)}
 className="flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-white pl-1.5 pr-2.5 text-xs font-bold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50"
 >
 {avatarUrl ? (
 <img
 src={avatarUrl}
 alt={shortName}
 className="h-6 w-6 rounded-lg object-cover"
 />
 ) : (
 <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-teal-600 text-[10px] font-black text-white">
 {initials}
 </span>
 )}
 <span className="hidden max-w-[78px] truncate sm:inline">{shortName}</span>
 <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
 </button>
 ) : (
 <button
 type="button"
 onClick={() => onOpenAuth('login')}
 className="flex h-9 items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 text-xs font-bold text-white shadow-sm transition hover:bg-teal-700"
 >
 <LogIn className="h-3.5 w-3.5" />
 <span>Masuk</span>
 </button>
 )}

 {menuOpen && userEmail && (
 <div className="animate-pop absolute right-0 top-11 z-40 w-56 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl">
 <div className="border-b border-slate-100 px-3 py-2">
 <div className="truncate text-xs font-bold text-slate-900">
 {displayName || 'Pelajar GoSchool'}
 </div>
 <div className="truncate text-[11px] font-medium text-slate-500">
 {userEmail}
 </div>
 </div>
 <button
 type="button"
 onClick={() => {
 setMenuOpen(false);
 onChangeTab('profile');
 }}
 className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
 >
 <User className="h-4 w-4 text-teal-600" /> Profil &amp; Pengaturan
 </button>
 <button
 type="button"
 onClick={() => {
 setMenuOpen(false);
 onChangeTab('achievements');
 }}
 className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
 >
 <Trophy className="h-4 w-4 text-amber-500" /> Pencapaian &amp; Catatan
 </button>
 {onOpenVerifyCert && (
 <button
 type="button"
 onClick={() => {
 setMenuOpen(false);
 onOpenVerifyCert();
 }}
 className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
 >
 <ShieldCheck className="h-4 w-4 text-emerald-600" /> Cek Sertifikat
 </button>
 )}
 <button
 type="button"
 onClick={() => {
 onToggleSound();
 }}
 className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
 >
 <span className="inline-flex items-center gap-2">
 {soundEnabled ? (
 <Volume2 className="h-4 w-4 text-sky-600" />
 ) : (
 <VolumeX className="h-4 w-4 text-slate-400" />
 )}
 Efek suara
 </span>
 <span className="text-[10px] font-bold text-slate-500">
 {soundEnabled ? 'Aktif' : 'Mati'}
 </span>
 </button>
 <button
 type="button"
 onClick={() => {
 setMenuOpen(false);
 onSignOut();
 }}
 className="mt-1 flex w-full items-center gap-2 rounded-xl border-t border-slate-100 px-3 py-2 pt-2.5 text-xs font-bold text-rose-600 transition hover:bg-rose-50"
 >
 <LogOut className="h-4 w-4" /> Keluar Akun
 </button>
 </div>
 )}
 </div>
 </div>
 </div>
 </header>

 {/* Mobile Fixed Bottom Navigation */}
 <nav
 aria-label="Navigasi seluler"
 className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/90 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] pt-1.5 backdrop-blur-md lg:hidden"
 >
 <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
 {mobileNavItems.map((item) => {
 const Icon = item.icon;
 const active = activeTab === item.id;
 return (
 <button
 key={item.id}
 type="button"
 onClick={() => onChangeTab(item.id)}
 className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-bold transition ${
 active ? 'bg-teal-50 text-teal-700' : 'text-slate-500'
 }`}
 >
 <Icon className="h-4 w-4" />
 <span>{item.label}</span>
 </button>
 );
 })}
 </div>
 </nav>
 </>
 );
}

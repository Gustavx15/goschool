import { Award, CheckCircle2, Info, Sparkles, X, Zap } from 'lucide-react';
import type { ToastItem } from '../data/types';

interface ToastContainerProps {
 toasts: ToastItem[];
 onDismiss: (id: string) => void;
}

const TONE_STYLES: Record<ToastItem['tone'], { box: string; icon: typeof Zap }> = {
 xp: { box: 'border-[#84D8FF] bg-teal-50 text-[#0369A1]', icon: Zap },
 badge: { box: 'border-[#FFE066] bg-[#FFFBEB] text-[#92400E]', icon: Award },
 level: { box: 'border-emerald-200 bg-emerald-50 text-emerald-800', icon: Sparkles },
 info: { box: 'border-[#E2E8F0] bg-white text-[#1E293B]', icon: Info },
 warn: { box: 'border-[#FFC1C1] bg-[#FFF0F0] text-[#B91C1C]', icon: CheckCircle2 },
};

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
 if (toasts.length === 0) return null;
 return (
 <div className="fixed bottom-5 right-5 z-50 flex w-full max-w-xs flex-col gap-2.5 sm:max-w-sm">
 {toasts.map((t) => {
 const style = TONE_STYLES[t.tone];
 const Icon = style.icon;
 return (
 <div
 key={t.id}
 className={`animate-pop flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-lg ${style.box}`}
 >
 <Icon className="mt-0.5 h-5 w-5 shrink-0" />
 <div className="min-w-0 flex-1">
 <div className="text-sm font-black">{t.title}</div>
 {t.message && <div className="text-xs font-semibold opacity-90">{t.message}</div>}
 </div>
 <button
 type="button"
 onClick={() => onDismiss(t.id)}
 aria-label="Tutup notifikasi"
 className="rounded-lg p-0.5 opacity-60 transition hover:opacity-100"
 >
 <X className="h-4 w-4" />
 </button>
 </div>
 );
 })}
 </div>
 );
}

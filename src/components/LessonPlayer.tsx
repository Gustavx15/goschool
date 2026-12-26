import { useEffect, useState } from 'react';
import {
 ArrowRight,
 CheckCircle2,
 Infinity as InfinityIcon,
 Keyboard,
 Lightbulb,
 ListChecks,
 RotateCcw,
 Trophy,
 X,
 XCircle,
 Zap,
} from 'lucide-react';
import type { Lesson, Track } from '../data/types';
import { playComplete, playCorrect, playTap, playWrong } from '../utils/sound';
import { CodeBlock } from './CodeBlock';

interface LessonPlayerProps {
 track: Track;
 lesson: Lesson;
 soundEnabled: boolean;
 isRepeat?: boolean;
 nextLessonTitle?: string;
 questionTrackMap?: Record<string, string>;
 onAnswer: (correct: boolean, questionId: string) => void;
 onComplete: (correctCount: number, totalCount: number) => void;
 onNextLesson?: () => void;
 onExit: () => void;
}

export function LessonPlayer({
 track,
 lesson,
 soundEnabled,
 isRepeat = false,
 nextLessonTitle,
 questionTrackMap,
 onAnswer,
 onComplete,
 onNextLesson,
 onExit,
}: LessonPlayerProps) {
 const totalSteps = lesson.cards.length + lesson.questions.length;
 const [step, setStep] = useState(0);
 const [selected, setSelected] = useState<number | null>(null);
 const [typingMode, setTypingMode] = useState(false);
 const [typedAnswer, setTypedAnswer] = useState('');
 const [checked, setChecked] = useState(false);
 const [lastResult, setLastResult] = useState(false);
 const [correctCount, setCorrectCount] = useState(0);
 const [finished, setFinished] = useState(false);
 const [repeatAtFinish, setRepeatAtFinish] = useState(isRepeat);
 const [wrongAnswers, setWrongAnswers] = useState<
 { prompt: string; chosen: string; correct: string; explanation: string }[]
 >([]);

 const isCard = step < lesson.cards.length;
 const card = isCard ? lesson.cards[step] : null;
 const qIndex = step - lesson.cards.length;
 const question = !isCard && !finished ? lesson.questions[qIndex] : null;
 const questionOrigin =
 question && questionTrackMap ? questionTrackMap[question.id] ?? track.name : track.name;

 const canType = question?.type === 'fill';
 const expectedText = question ? question.options[question.correctIndex] : '';
 const isReady = canType && typingMode ? typedAnswer.trim().length > 0 : selected !== null;
 const progressPct =
 totalSteps === 0 ? 100 : finished ? 100 : Math.round(((step + (checked ? 1 : 0)) / totalSteps) * 100);

 const handleCheck = () => {
 if (!question || !isReady || checked) return;
 const chosenText =
 canType && typingMode
 ? typedAnswer.trim()
 : selected !== null
 ? question.options[selected]
 : '';
 const ok =
 canType && typingMode
 ? typedAnswer.trim().toLowerCase() === expectedText.trim().toLowerCase()
 : selected === question.correctIndex;
 setLastResult(ok);
 setChecked(true);
 if (ok) {
 setCorrectCount((c) => c + 1);
 playCorrect(soundEnabled);
 } else {
 setWrongAnswers((prev) => [
 ...prev,
 {
 prompt: question.prompt,
 chosen: chosenText || '(kosong)',
 correct: expectedText,
 explanation: question.explanation,
 },
 ]);
 playWrong(soundEnabled);
 }
 onAnswer(ok, question.id);
 };

 const handleNext = () => {
 playTap(soundEnabled);
 if (step + 1 >= totalSteps) {
 setRepeatAtFinish(isRepeat);
 setFinished(true);
 playComplete(soundEnabled);
 onComplete(correctCount, lesson.questions.length);
 return;
 }
 setStep((s) => s + 1);
 setSelected(null);
 setTypedAnswer('');
 setTypingMode(false);
 setChecked(false);
 };

 const handleRetry = () => {
 playTap(soundEnabled);
 setStep(0);
 setSelected(null);
 setTypedAnswer('');
 setTypingMode(false);
 setChecked(false);
 setLastResult(false);
 setCorrectCount(0);
 setWrongAnswers([]);
 setRepeatAtFinish(isRepeat);
 setFinished(false);
 };

 useEffect(() => {
 if (finished) return;
 const onKeyDown = (e: KeyboardEvent) => {
 const target = e.target as HTMLElement | null;
 const isTypingInput = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';

 if (question && !checked && !typingMode && !isTypingInput) {
 const num = Number(e.key);
 if (num >= 1 && num <= question.options.length) {
 setSelected(num - 1);
 playTap(soundEnabled);
 return;
 }
 }

 if (e.key === 'Enter' && !isTypingInput) {
 if (card || checked) {
 e.preventDefault();
 handleNext();
 } else if (question && isReady) {
 e.preventDefault();
 handleCheck();
 }
 }
 };
 window.addEventListener('keydown', onKeyDown);
 return () => window.removeEventListener('keydown', onKeyDown);
 });

 if (finished) {
 const accuracy =
 lesson.questions.length > 0
 ? Math.round((correctCount / lesson.questions.length) * 100)
 : 100;
 const isReview = lesson.id === 'mistakes-review';
 const isBoss = lesson.id.startsWith('boss-');
 const isDaily = lesson.id === 'daily-challenge';
 const isPerfect =
 lesson.questions.length === 0 || correctCount === lesson.questions.length;
 const needsRetry = !isReview && !isDaily && !isPerfect;
 const earnedXp = isReview
 ? Math.max(10, correctCount * 10)
 : isDaily
 ? Math.max(15, correctCount * 9)
 : isBoss
 ? Math.max(80, correctCount * 10)
 : repeatAtFinish
 ? Math.round(lesson.xp * 0.5)
 : lesson.xp;

 return (
 <div className="mx-auto flex min-h-[75vh] max-w-xl flex-col items-center justify-center px-4 py-12 text-center">
 <div
 className={`animate-pop flex h-24 w-24 items-center justify-center rounded-3xl border-b text-white shadow-sm ${
 needsRetry
 ? 'border-amber-600 bg-amber-500'
 : 'border-[#CC9E00] bg-[#FFC800]'
 }`}
 >
 {needsRetry ? <RotateCcw className="h-11 w-11" /> : <Trophy className="h-12 w-12" />}
 </div>
 <h1 className="mt-6 text-3xl font-black tracking-tight text-[#1E293B]">
 {isReview
 ? 'Ulasan Selesai!'
 : isDaily
 ? 'Tantangan Selesai!'
 : isBoss
 ? isPerfect
 ? 'Ujian Akhir Sempurna!'
 : 'Ujian Akhir Belum 100%'
 : isPerfect
 ? 'Pelajaran Sempurna!'
 : 'Kuis Belum 100%'}
 </h1>
 <p className="mt-2 text-base font-semibold text-[#64748B]">
 {isReview
 ? 'Mantap! Soal yang kamu jawab benar sudah otomatis dihapus dari daftar kesalahan.'
 : isDaily
 ? `Keren! Streak harianmu aman terjaga (${correctCount}/${lesson.questions.length} benar).`
 : isBoss
 ? isPerfect
 ? `Luar biasa! Kamu lulus Ujian Akhir jalur ${track.name} (${correctCount}/${lesson.questions.length} benar). Sertifikat siap dibuka!`
 : `Kamu menjawab benar ${correctCount}/${lesson.questions.length} soal. Wajib 100% (${lesson.questions.length}/${lesson.questions.length}) untuk membuka sertifikat ${track.name}.`
 : isPerfect
 ? `Mantap! Semua ${lesson.questions.length} soal di ${lesson.title} (${track.name}) terjawab benar.`
 : `Materi sudah ditandai selesai, tapi skormu ${correctCount}/${lesson.questions.length}. Wajib 100% di semua modul untuk membuka Ujian Akhir & sertifikat.`}
 </p>

 <div className="mt-8 grid w-full grid-cols-2 gap-4">
 <div className="rounded-3xl border border-[#84D8FF] bg-teal-50 p-5">
 <div className="text-xs font-extrabold uppercase text-teal-700">XP Didapat</div>
 <div className="mt-1 inline-flex items-center gap-1 text-3xl font-black text-teal-700">
 <Zap className="h-6 w-6 fill-teal-500" /> +{earnedXp}
 </div>
 {repeatAtFinish && !isReview && !isBoss && !isDaily && (
 <div className="mt-1 text-[11px] font-bold text-teal-700/80">
 Ulang kuis (50% XP)
 </div>
 )}
 </div>
 <div
 className={`rounded-3xl border p-5 ${
 needsRetry ? 'border-amber-200 bg-amber-50' : 'border-emerald-200 bg-emerald-50'
 }`}
 >
 <div
 className={`text-xs font-extrabold uppercase ${
 needsRetry ? 'text-amber-800' : 'text-emerald-700'
 }`}
 >
 Akurasi Kuis
 </div>
 <div
 className={`mt-1 text-3xl font-black ${
 needsRetry ? 'text-amber-700' : 'text-emerald-700'
 }`}
 >
 {accuracy}%
 </div>
 <div
 className={`mt-0.5 text-[11px] font-bold ${
 needsRetry ? 'text-amber-700/90' : 'text-emerald-700/80'
 }`}
 >
 {correctCount}/{lesson.questions.length} benar
 </div>
 </div>
 </div>

 {wrongAnswers.length > 0 && (
 <div className="mt-6 w-full rounded-3xl border border-amber-200 bg-white p-5 text-left shadow-sm">
 <div className="mb-3 flex items-center justify-between gap-2">
 <h2 className="text-sm font-black text-amber-900">
 Pembahasan Soal yang Salah ({wrongAnswers.length})
 </h2>
 <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
 Pelajari sebelum ulang
 </span>
 </div>
 <div className="max-h-64 space-y-3 overflow-y-auto pr-1">
 {wrongAnswers.map((item, idx) => (
 <div
 key={`${idx}-${item.prompt.slice(0, 16)}`}
 className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs"
 >
 <div className="font-extrabold text-slate-900">
 {idx + 1}. {item.prompt}
 </div>
 <div className="mt-1.5 text-rose-700">
 <span className="font-bold">Jawabanmu:</span> {item.chosen}
 </div>
 <div className="mt-0.5 text-emerald-700">
 <span className="font-bold">Jawaban benar:</span> {item.correct}
 </div>
 {item.explanation && (
 <p className="mt-1 text-[11px] font-medium leading-relaxed text-slate-600">
 {item.explanation}
 </p>
 )}
 </div>
 ))}
 </div>
 </div>
 )}

 <div className="mt-8 flex w-full flex-col gap-3">
 {needsRetry && (
 <button
 type="button"
 onClick={handleRetry}
 className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 py-4 text-sm font-black uppercase tracking-wide text-white transition hover:bg-amber-600 active:translate-y-0.5"
 >
 <RotateCcw className="h-4 w-4" />
 <span>Ulangi Kuis Sekarang</span>
 </button>
 )}
 {onNextLesson && !isReview && !isBoss && !isDaily && isPerfect && (
 <button
 type="button"
 onClick={onNextLesson}
 className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-600 py-4 text-sm font-black uppercase tracking-wide text-white transition hover:bg-teal-700 active:translate-y-0.5"
 >
 <span>Lanjut ke {nextLessonTitle ? nextLessonTitle : 'Bab Berikutnya'}</span>
 <ArrowRight className="h-4 w-4" />
 </button>
 )}
 <button
 type="button"
 onClick={onExit}
 className={`w-full rounded-2xl border-b py-4 text-base font-black uppercase tracking-wide transition active:translate-y-0.5 ${
 needsRetry || (onNextLesson && !isReview && !isBoss && !isDaily && isPerfect)
 ? 'border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC]'
 : 'border-emerald-300 bg-teal-600 text-white hover:bg-teal-700'
 }`}
 >
 Kembali Belajar
 </button>
 </div>
 </div>
 );
 }

 return (
 <div className="flex min-h-[calc(100vh-70px)] flex-col bg-[#F7F9FC]">
 <div className="mx-auto flex w-full max-w-4xl items-center gap-4 px-4 pt-6 sm:px-6">
 <button
 type="button"
 onClick={onExit}
 aria-label="Keluar dari pelajaran"
 className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#1E293B]"
 >
 <X className="h-5 w-5" />
 </button>
 <div className="h-4 flex-1 overflow-hidden rounded-full bg-[#E2E8F0]">
 <div
 className="h-full rounded-full bg-teal-600 transition-all duration-300"
 style={{ width: `${Math.max(6, progressPct)}%` }}
 />
 </div>
 <div
 title="Belajar bebas tanpa batas nyawa"
 className="inline-flex items-center gap-1 rounded-xl border-2 border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-black text-emerald-700"
 >
 <InfinityIcon className="h-4 w-4" />
 <span className="hidden sm:inline">Bebas</span>
 </div>
 </div>

 <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-8 sm:px-6">
 {card && (
 <div className="animate-pop rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-9">
 <div className="mb-4 flex items-center justify-between gap-2">
 <span
 className="rounded-full px-3 py-1 text-xs font-black uppercase tracking-wide text-white"
 style={{ backgroundColor: track.accent }}
 >
 Materi {step + 1}/{lesson.cards.length}
 </span>
 <span className="text-xs font-extrabold text-[#94A3B8]">{lesson.level}</span>
 </div>

 <h2 className="text-2xl font-black tracking-tight text-[#1E293B]">{card.title}</h2>
 <p className="mt-3 text-base font-medium leading-relaxed text-[#475569]">{card.body}</p>

 {card.code && (
 <div className="mt-5">
 <CodeBlock
 code={card.code}
 label={card.codeLabel ?? 'contoh'}
 soundEnabled={soundEnabled}
 />
 </div>
 )}

 {card.tip && (
 <div className="mt-5 flex items-start gap-3 rounded-2xl border-2 border-[#FFE4B5] bg-[#FFF8EB] p-4 text-sm font-semibold text-[#92400E]">
 <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
 <span>{card.tip}</span>
 </div>
 )}
 </div>
 )}

 {question && (
 <div className="animate-pop rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-9">
 <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
 <div className="flex flex-wrap items-center gap-2">
 <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-teal-700">
 Kuis {qIndex + 1}/{lesson.questions.length} •{' '}
 {question.type === 'output'
 ? 'Tebak Output'
 : question.type === 'fill'
 ? 'Lengkapi Kode'
 : 'Pilihan Ganda'}
 </span>
 {lesson.id === 'mistakes-review' && (
 <span className="rounded-full bg-[#FFF3D6] px-2.5 py-1 text-[11px] font-black uppercase text-[#B45309]">
 {questionOrigin}
 </span>
 )}
 </div>

 {canType && !checked && (
 <button
 type="button"
 onClick={() => {
 setTypingMode((v) => !v);
 setSelected(null);
 setTypedAnswer('');
 playTap(soundEnabled);
 }}
 className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-extrabold text-[#475569] transition hover:border-teal-400 hover:text-teal-700"
 >
 {typingMode ? (
 <>
 <ListChecks className="h-3.5 w-3.5" /> Mode Pilihan
 </>
 ) : (
 <>
 <Keyboard className="h-3.5 w-3.5" /> Mode Ketik
 </>
 )}
 </button>
 )}
 </div>

 <h2 className="text-xl font-black text-[#1E293B] sm:text-2xl">{question.prompt}</h2>

 {question.code && (
 <div className="mt-4">
 <CodeBlock code={question.code} soundEnabled={soundEnabled} />
 </div>
 )}

 {canType && typingMode ? (
 <div className="mt-6 space-y-3">
 <input
 type="text"
 disabled={checked}
 value={typedAnswer}
 onChange={(e) => setTypedAnswer(e.target.value)}
 onKeyDown={(e) => {
 if (e.key === 'Enter' && isReady && !checked) {
 handleCheck();
 } else if (e.key === 'Enter' && checked) {
 handleNext();
 }
 }}
 placeholder="Ketik kata kunci / jawaban tepat di sini..."
 className={`w-full rounded-2xl border px-4 py-4 font-mono text-base font-bold outline-none transition ${
 checked
 ? lastResult
 ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
 : 'border-[#CC3232] bg-[#FFE8E8] text-[#B91C1C]'
 : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#1E293B] focus:border-teal-500 focus:bg-white'
 }`}
 />
 {checked && !lastResult && (
 <p className="text-sm font-bold text-emerald-700">
 Jawaban yang benar:{' '}
 <code className="rounded bg-emerald-50 px-2 py-0.5 font-mono">{expectedText}</code>
 </p>
 )}
 </div>
 ) : (
 <div className="mt-6 grid gap-3">
 {question.options.map((opt, idx) => {
 const isSelected = selected === idx;
 const showRight = checked && idx === question.correctIndex;
 const showWrong = checked && isSelected && idx !== question.correctIndex;

 return (
 <button
 key={opt}
 type="button"
 disabled={checked}
 onClick={() => {
 setSelected(idx);
 playTap(soundEnabled);
 }}
 className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm font-extrabold transition ${
 showRight
 ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
 : showWrong
 ? 'animate-shake border-[#CC3232] bg-[#FFE8E8] text-[#B91C1C]'
 : isSelected
 ? 'border-teal-600 bg-teal-50 text-teal-700'
 : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC]'
 }`}
 >
 <span className="flex items-center gap-3">
 <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-current/25 text-xs font-black">
 {idx + 1}
 </span>
 <span className="font-mono sm:font-sans">{opt}</span>
 </span>
 {showRight && <CheckCircle2 className="h-5 w-5 text-emerald-700" />}
 {showWrong && <XCircle className="h-5 w-5 text-[#CC3232]" />}
 </button>
 );
 })}
 </div>
 )}

 {!typingMode && (
 <p className="mt-4 text-[11px] font-bold text-[#94A3B8]">
 Shortcut: tekan angka 1–{question.options.length} untuk memilih, lalu Enter untuk
 periksa/lanjut.
 </p>
 )}
 </div>
 )}
 </main>

 <footer
 className={`border-t-2 px-4 py-4 transition ${
 checked
 ? lastResult
 ? 'border-emerald-200 bg-[#D7FFB8]'
 : 'border-[#FFA5A5] bg-[#FFDFE0]'
 : 'border-[#E2E8F0] bg-white'
 }`}
 >
 <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-2">
 <div className="flex-1">
 {checked && question && (
 <div className={lastResult ? 'text-emerald-700' : 'text-[#B91C1C]'}>
 <div className="text-base font-black">
 {lastResult ? 'Mantap, benar!' : 'Belum tepat, simak penjelasannya:'}
 </div>
 <p className="mt-0.5 text-sm font-semibold">{question.explanation}</p>
 </div>
 )}
 </div>

 {card ? (
 <button
 type="button"
 onClick={handleNext}
 className="inline-flex items-center gap-2 rounded-2xl bg-teal-600 px-7 py-3 text-sm font-black uppercase tracking-wide text-white transition hover:bg-teal-700"
 >
 Lanjut <ArrowRight className="h-4 w-4" />
 </button>
 ) : !checked ? (
 <button
 type="button"
 disabled={!isReady}
 onClick={handleCheck}
 className="rounded-2xl bg-teal-600 px-7 py-3 text-sm font-black uppercase tracking-wide text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:border-[#CBD5E1] disabled:bg-[#E2E8F0] disabled:text-[#94A3B8]"
 >
 Periksa
 </button>
 ) : (
 <button
 type="button"
 onClick={handleNext}
 className={`rounded-2xl border-b px-7 py-3 text-sm font-black uppercase tracking-wide text-white transition ${
 lastResult
 ? 'border-emerald-300 bg-teal-600 hover:bg-teal-700'
 : 'border-[#CC3232] bg-[#FF4B4B] hover:bg-[#EA3F3F]'
 }`}
 >
 {step + 1 >= totalSteps ? 'Lihat Hasil' : 'Lanjut'}
 </button>
 )}
 </div>
 </footer>
 </div>
 );
}

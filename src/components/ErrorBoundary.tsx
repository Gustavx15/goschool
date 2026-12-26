import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';

interface Props {
 children: ReactNode;
}

interface State {
 hasError: boolean;
 message: string;
}

export class ErrorBoundary extends Component<Props, State> {
 state: State = { hasError: false, message: '' };

 static getDerivedStateFromError(error: Error): State {
 return { hasError: true, message: error.message };
 }

 componentDidCatch(error: Error, info: ErrorInfo) {
 console.error('GoSchool ErrorBoundary:', error, info);
 }

 render() {
 if (this.state.hasError) {
 return (
 <div className="flex min-h-screen items-center justify-center bg-[#F7F9FC] p-6">
 <div className="max-w-md rounded-3xl border border-[#E2E8F0] bg-white p-8 text-center">
 <h1 className="text-2xl font-black text-[#1E293B]">Ups, terjadi gangguan kecil</h1>
 <p className="mt-2 text-sm font-medium text-[#64748B]">
 Progres belajarmu tetap aman di akun cloud Supabase. Muat ulang halaman untuk melanjutkan.
 </p>
 {import.meta.env.DEV && this.state.message && (
 <pre className="mt-4 overflow-x-auto rounded-xl bg-[#F1F5F9] p-3 text-left font-mono text-xs text-[#B91C1C]">
 {this.state.message}
 </pre>
 )}
 <button
 type="button"
 onClick={() => window.location.reload()}
 className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-teal-600 px-6 py-3 text-sm font-black text-white"
 >
 <RotateCcw className="h-4 w-4" /> Muat Ulang
 </button>
 </div>
 </div>
 );
 }
 return this.props.children;
 }
}

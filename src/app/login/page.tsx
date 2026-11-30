'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Eye,
  EyeOff,
  Loader2,
  TrendingUp,
  ShieldCheck,
  Lock,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        router.push('/dashboard');
        router.refresh();
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;

        if (data.session) {
          router.push('/dashboard');
          router.refresh();
        } else {
          setSuccessMsg(
            'Akun berhasil dibuat! Cek email untuk konfirmasi atau silakan masuk.'
          );
          setMode('login');
        }
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Terjadi kesalahan sistem.';
      setErrorMsg(
        message === 'Invalid login credentials'
          ? 'Email atau kata sandi salah. Silakan periksa kembali.'
          : message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMsg(null);
    setGoogleLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/dashboard`,
        },
      });
      if (error) throw error;
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Login Google belum diaktifkan di Supabase.'
      );
      setGoogleLoading(false);
    }
  };

  const isBusy = loading || googleLoading;

  return (
    <div className="min-h-screen bg-[#0B0E14] text-slate-100 grid lg:grid-cols-2">
      {/* Sisi Kiri: Terminal Preview */}
      <div className="hidden lg:flex flex-col justify-between border-r border-[#1E222D] px-14 py-10 relative overflow-hidden">
        <div className="pointer-events-none absolute top-1/3 left-1/4 h-80 w-80 rounded-full bg-[#00C076]/6 blur-[100px]" />

        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00C076] text-[#0B0E14]">
            <TrendingUp className="h-4 w-4 stroke-[2.5]" />
          </div>
          <span className="font-mono text-base font-bold tracking-tight text-white">
            KasBit
          </span>
          <span className="rounded-md border border-[#00C076]/30 bg-[#00C076]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#00C076]">
            PERSONAL TERMINAL
          </span>
        </div>

        <div className="my-auto max-w-lg space-y-6">
          <div>
            <h1 className="text-3xl font-bold leading-snug tracking-tight text-white">
              Pantau arus kas & aset dengan presisi terminal.
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
              Satu ruang kerja terpadu untuk melacak kekayaan bersih, alokasi multi-dompet, dan target tabungan secara real-time.
            </p>
          </div>

          <div className="rounded-2xl border border-[#1E222D] bg-[#11151E] p-5 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <span className="h-2 w-2 rounded-full bg-[#00C076]" />
                  <span>Total Kekayaan Bersih</span>
                </div>
                <p className="mt-1.5 font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                  Rp 48.750.000
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                  +Rp 6.280.000 dalam 30 hari terakhir
                </p>
              </div>
              <span className="rounded-full border border-[#00C076]/30 bg-[#00C076]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#00C076]">
                +14.8%
              </span>
            </div>

            <div className="mt-4 h-28 w-full overflow-hidden">
              <svg
                viewBox="0 0 400 100"
                className="h-full w-full overflow-visible"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="kasbitAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00C076" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#00C076" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,82 Q45,78 85,68 T175,54 T265,36 T340,22 L400,12 L400,100 L0,100 Z"
                  fill="url(#kasbitAreaGrad)"
                />
                <path
                  d="M0,82 Q45,78 85,68 T175,54 T265,36 T340,22 L400,12"
                  fill="none"
                  stroke="#00C076"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="400" cy="12" r="4" fill="#00C076" />
              </svg>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2.5 border-t border-[#1E222D] pt-3.5">
              <div className="rounded-xl border border-[#1E222D] bg-[#0B0E14]/80 p-2.5">
                <p className="text-[10px] text-slate-500">Rekening Utama</p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-slate-200 tabular-nums">
                  Rp 18.250.000
                </p>
              </div>
              <div className="rounded-xl border border-[#1E222D] bg-[#0B0E14]/80 p-2.5">
                <p className="text-[10px] text-slate-500">Portofolio & RDN</p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-[#00C076] tabular-nums">
                  Rp 24.500.000
                </p>
              </div>
              <div className="rounded-xl border border-[#1E222D] bg-[#0B0E14]/80 p-2.5">
                <p className="text-[10px] text-slate-500">Dana Darurat</p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-slate-200 tabular-nums">
                  Rp 6.000.000
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-[#1E222D] bg-[#11151E]/60 px-3 py-2.5">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#00C076]" />
            <div>
              <p className="text-[11px] font-semibold text-slate-200">Enkripsi RLS</p>
              <p className="text-[10px] text-slate-500">Data terisolasi</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-[#1E222D] bg-[#11151E]/60 px-3 py-2.5">
            <Lock className="h-4 w-4 shrink-0 text-[#00C076]" />
            <div>
              <p className="text-[11px] font-semibold text-slate-200">Supabase Auth</p>
              <p className="text-[10px] text-slate-500">Sesi terproteksi</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-[#1E222D] bg-[#11151E]/60 px-3 py-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00C076]" />
            <div>
              <p className="text-[11px] font-semibold text-slate-200">Privasi Terjamin</p>
              <p className="text-[10px] text-slate-500">Tanpa iklan</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sisi Kanan: Form Autentikasi */}
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-[400px]">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Beranda
          </Link>

          <div className="rounded-2xl border border-[#1E222D] bg-[#131722] p-7 shadow-2xl">
            <h2 className="text-xl font-bold text-white">
              {mode === 'login' ? 'Selamat datang kembali' : 'Buat akun KasBit'}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {mode === 'login'
                ? 'Masuk untuk memantau portofolio & arus kas harianmu.'
                : 'Daftar gratis dalam 10 detik untuk mulai mencatat keuangan.'}
            </p>

            <div className="mt-5 grid grid-cols-2 rounded-xl border border-[#1E222D] bg-[#0B0E14] p-1">
              <button
                type="button"
                disabled={isBusy}
                onClick={() => {
                  setMode('login');
                  setErrorMsg(null);
                }}
                className={`rounded-lg py-2 text-xs font-semibold transition ${
                  mode === 'login'
                    ? 'bg-[#1E222D] text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Masuk Akun
              </button>
              <button
                type="button"
                disabled={isBusy}
                onClick={() => {
                  setMode('register');
                  setErrorMsg(null);
                }}
                className={`rounded-lg py-2 text-xs font-semibold transition ${
                  mode === 'register'
                    ? 'bg-[#1E222D] text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Daftar Baru
              </button>
            </div>

            {errorMsg && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#FF4D4F]/30 bg-[#FF4D4F]/10 p-3 text-xs text-[#FF4D4F]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#00C076]/30 bg-[#00C076]/10 p-3 text-xs text-[#00C076]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Alamat Email
                </label>
                <input
                  type="email"
                  required
                  disabled={isBusy}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full rounded-xl border border-[#1E222D] bg-[#0B0E14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#00C076] focus:ring-2 focus:ring-[#00C076]/20 disabled:opacity-50"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-medium text-slate-300">
                    Kata Sandi
                  </label>
                  {mode === 'register' && (
                    <span className="text-[11px] text-slate-500">Min. 6 karakter</span>
                  )}
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    disabled={isBusy}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full rounded-xl border border-[#1E222D] bg-[#0B0E14] py-2.5 pl-3.5 pr-11 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#00C076] focus:ring-2 focus:ring-[#00C076]/20 disabled:opacity-50"
                  />
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Sembunyikan sandi' : 'Lihat sandi'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-[#1E222D] hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isBusy}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#00C076] px-4 py-3 text-sm font-bold text-[#0B0E14] shadow-lg shadow-[#00C076]/15 transition hover:bg-[#00d684] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-75"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{mode === 'login' ? 'Memverifikasi...' : 'Mendaftarkan...'}</span>
                  </>
                ) : mode === 'login' ? (
                  'Masuk ke Terminal'
                ) : (
                  'Daftar Akun Gratis'
                )}
              </button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#1E222D]" />
              <span className="text-[11px] text-slate-500">atau</span>
              <div className="h-px flex-1 bg-[#1E222D]" />
            </div>

            <button
              type="button"
              disabled={isBusy}
              onClick={handleGoogleLogin}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#1E222D] bg-[#0B0E14] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-[#1A202E] active:scale-[0.98] disabled:opacity-50"
            >
              {googleLoading ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#00C076]" />
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.5 12.3c0-.8-.1-1.7-.2-2.5H12v4.8h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.3 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.6 7.4C.6 9.4 0 11.6 0 14s.6 4.6 1.6 6.6l3.7-2.8z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 21.4 7.4 24 12 24z"
                  />
                </svg>
              )}
              <span>Masuk dengan Google</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

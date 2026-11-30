'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  TrendingUp, ShieldCheck, Smartphone, Database, Eye, EyeOff,
  Repeat, Layers, Target, FileSpreadsheet, ArrowRight, ChevronDown,
  CheckCircle2, Lock, RefreshCw
} from 'lucide-react';

const DAILY_STEPS = [
  {
    step: '01',
    title: 'Catat dalam 3 Detik',
    desc: 'Pilih tipe pemasukan, pengeluaran, atau transfer antar dompet lalu masukkan nominal Rupiah.',
  },
  {
    step: '02',
    title: 'Saldo & Budget Otomatis Update',
    desc: 'Saldo dompet langsung berubah dan pemakaian batas anggaran bulanan otomatis terhitung.',
  },
  {
    step: '03',
    title: 'Pantau Tren & Target',
    desc: 'Lihat grafik arus kas 6 bulan, progres dana darurat, dan laporan kategori dari satu layar.',
  },
];

const SETUP_STEPS = [
  {
    no: '1',
    title: 'Clone / Fork Repo',
    desc: 'Simpan kode sumber KasBit ke akun GitHub pribadi agar kendali kode sepenuhnya milikmu.',
  },
  {
    no: '2',
    title: 'Siapkan Supabase',
    desc: 'Buat proyek gratis di Supabase dan jalankan skema SQL + kebijakan RLS satu kali.',
  },
  {
    no: '3',
    title: 'Deploy ke Vercel',
    desc: 'Hubungkan repo ke Vercel dan isi URL serta Anon Key Supabase di Environment Variables.',
  },
  {
    no: '4',
    title: 'Mulai Mencatat',
    desc: 'Buka aplikasi dari browser laptop atau tambahkan ke layar utama HP, lalu login akunmu.',
  },
];

const TECH_STACK = [
  'Next.js 15', 'TypeScript', 'Tailwind CSS v4', 'Supabase',
  'PostgreSQL + RLS', 'Recharts', 'Lucide Icons', 'Vercel', 'Capacitor (APK)',
];

const FAQS = [
  {
    q: 'Apakah data keuangan saya aman dan tidak dilihat orang lain?',
    a: 'Aman. Seluruh data tersimpan di database PostgreSQL Supabase milikmu sendiri dengan Row Level Security (RLS), sehingga setiap akun hanya bisa mengakses catatannya masing-masing.',
  },
  {
    q: 'Berapa biaya untuk menjalankan dan memakai KasBit?',
    a: 'Gratis tanpa biaya langganan. Kamu cukup memanfaatkan tier gratis dari Supabase dan Vercel yang sudah sangat lega untuk pemakaian pribadi maupun kelompok terbatas.',
  },
  {
    q: 'Apakah nyaman dibuka dari HP atau bisa dijadikan aplikasi Android?',
    a: 'Ya. Antarmuka KasBit dirancang responsif untuk layar HP dengan navigasi bawah khusus mobile, bisa di-pin ke Home Screen (PWA), serta siap dibungkus menjadi file APK via Capacitor.',
  },
  {
    q: 'Apakah semua fitur tambahan wajib langsung dipakai sejak awal?',
    a: 'Tidak wajib. Kamu bisa mulai dari fitur paling dasar seperti mencatat pemasukan dan pengeluaran harian, lalu mengaktifkan budget atau target tabungan kapan pun dibutuhkan.',
  },
];

export default function LandingPage() {
  const [privacyMode, setPrivacyMode] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const mask = (text: string) => (privacyMode ? 'Rp •••••••' : text);

  return (
    <div className="min-h-screen bg-[#0B0E14] bg-[radial-gradient(ellipse_at_top_left,rgba(0,192,118,0.08),transparent_45%)] text-slate-200">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#1E2532] bg-[#0B0E14]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00C076] text-[#0B0E14]">
              <TrendingUp className="h-4 w-4 stroke-[2.5]" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">KasBit</span>
            <span className="hidden rounded-md border border-[#00C076]/30 bg-[#00C076]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#00C076] sm:inline">
              PERSONAL TERMINAL
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-400 md:flex">
            <a href="#fitur" className="hover:text-white transition">Fitur</a>
            <a href="#cara-kerja" className="hover:text-white transition">Cara Kerja</a>
            <a href="#faq" className="hover:text-white transition">FAQ</a>
            <Link href="/demo" className="hover:text-[#00C076] transition">Demo</Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/demo"
              className="hidden rounded-lg border border-[#1E2532] bg-[#111621] px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-600 sm:inline-block"
            >
              Coba Demo
            </Link>
            <Link
              href="/login"
              className="rounded-lg bg-[#00C076] px-4 py-1.5 text-xs font-semibold text-[#0B0E14] hover:bg-[#00d684] transition"
            >
              Masuk
            </Link>
          </div>
        </div>
      </header>

      {/* 1. HERO SECTION */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#00C076]/25 bg-[#00C076]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#00C076]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00C076] animate-pulse" />
              KENDALI KAS PRIBADI • RUPIAH
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.15]">
              Kendali penuh atas setiap rupiah di{' '}
              <span className="text-[#00C076]">arus kas pribadimu.</span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
              Catat transaksi harian, kendalikan budget bulanan, pantau hutang/piutang, kejar target
              tabungan, hingga lihat rekap arus kas bersih dalam satu terminal gelap yang cepat.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-[#00C076] px-6 py-3 text-sm font-semibold text-[#0B0E14] shadow-lg shadow-[#00C076]/15 hover:bg-[#00d684] transition"
              >
                Buka Dashboard <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#fitur"
                className="inline-flex items-center gap-2 rounded-xl border border-[#1E2532] bg-[#111621] px-6 py-3 text-sm font-medium text-white hover:border-slate-600 transition"
              >
                Lihat Fitur
              </a>
            </div>

            {/* 3 Poin Kepercayaan */}
            <div className="mt-7 grid gap-2.5 text-xs text-slate-300 sm:grid-cols-3">
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 shrink-0 text-[#00C076]" />
                <span>Database sendiri</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#00C076]" />
                <span>Tanpa biaya langganan</span>
              </div>
              <div className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 shrink-0 text-[#00C076]" />
                <span>Responsif HP &amp; desktop</span>
              </div>
            </div>
          </div>

          {/* Preview Mockup Dashboard */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#1E2532] bg-[#111621] p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#1E2532] pb-3.5">
                <div>
                  <p className="font-mono text-[11px] uppercase text-slate-400">Preview Terminal</p>
                  <p className="text-sm font-semibold text-white">Ringkasan Kekayaan Bersih</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPrivacyMode((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E2532] bg-[#0B0E14] px-2.5 py-1 text-[11px] text-slate-300 hover:border-[#00C076]"
                >
                  {privacyMode ? <EyeOff className="h-3.5 w-3.5 text-[#00C076]" /> : <Eye className="h-3.5 w-3.5 text-slate-400" />}
                  {privacyMode ? 'Mode Privasi ON' : 'Sembunyikan Saldo'}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-xs text-slate-400">Total Kekayaan Bersih</p>
                  <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums sm:text-3xl">
                    {mask('Rp 58.250.000')}
                  </p>
                </div>
                <span className="rounded-full border border-[#00C076]/30 bg-[#00C076]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#00C076]">
                  +14.8% bln ini
                </span>
              </div>

              {/* Sparkline */}
              <div className="my-4 h-24 w-full">
                <svg viewBox="0 0 600 100" className="h-full w-full overflow-visible" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="kasbitHeroGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00C076" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#00C076" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,85 C120,82 220,68 330,52 C430,36 510,22 600,10 L600,100 L0,100 Z" fill="url(#kasbitHeroGlow)" />
                  <path d="M0,85 C120,82 220,68 330,52 C430,36 510,22 600,10" fill="none" stroke="#00C076" strokeWidth="2.5" />
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-[#1E2532] bg-[#0B0E14] p-3">
                  <p className="text-[10px] text-slate-400">MASUK (BLN)</p>
                  <p className="mt-1 font-mono text-xs font-bold text-[#00C076] tabular-nums sm:text-sm">
                    {mask('+Rp 14.920.000')}
                  </p>
                </div>
                <div className="rounded-xl border border-[#1E2532] bg-[#0B0E14] p-3">
                  <p className="text-[10px] text-slate-400">KELUAR (BLN)</p>
                  <p className="mt-1 font-mono text-xs font-bold text-[#FF4D4F] tabular-nums sm:text-sm">
                    {mask('-Rp 4.210.000')}
                  </p>
                </div>
                <div className="rounded-xl border border-[#1E2532] bg-[#0B0E14] p-3">
                  <p className="text-[10px] text-slate-400">SELISIH KAS</p>
                  <p className="mt-1 font-mono text-xs font-bold text-white tabular-nums sm:text-sm">
                    {mask('+Rp 10.710.000')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECTION FITUR UTAMA (6 KARTU KONTEKSTUAL) */}
      <section id="fitur" className="border-t border-[#1E2532] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#00C076]">Fitur Utama</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Dirancang ringkas untuk arus kas nyata sehari-hari.
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Setiap kartu fitur menampilkan contoh kondisi asli agar kamu bisa langsung membayangkan alurnya.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {/* Fitur 1 */}
            <div className="rounded-2xl border border-[#1E2532] bg-[#111621] p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-[#00C076]/10 p-2 text-[#00C076]"><TrendingUp className="h-4 w-4" /></span>
                <span className="font-mono text-[11px] text-[#00C076]">REAL-TIME</span>
              </div>
              <h3 className="mt-4 font-semibold text-white">Dashboard Saldo &amp; Net Worth</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Gabungkan saldo BCA, GoPay, Tunai, dan RDN dalam satu grafik tren kekayaan bersih 6 bulan.
              </p>
              <div className="mt-4 rounded-xl border border-[#1E2532] bg-[#0B0E14] p-3 font-mono text-xs">
                <div className="flex justify-between text-slate-400"><span>Net Cashflow</span><span className="text-[#00C076]">+Rp 8.450.000</span></div>
                <div className="mt-1 flex justify-between text-slate-400"><span>Saving Rate</span><span className="text-white">38.4%</span></div>
              </div>
            </div>

            {/* Fitur 2 */}
            <div className="rounded-2xl border border-[#1E2532] bg-[#111621] p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-amber-400/10 p-2 text-amber-400"><ShieldCheck className="h-4 w-4" /></span>
                <span className="font-mono text-[11px] text-slate-400">ALERT BUDGET</span>
              </div>
              <h3 className="mt-4 font-semibold text-white">Budget Bulanan &amp; Peringatan</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Indikator warna otomatis memberi sinyal saat pengeluaran mendekati atau melewati batas bulanan.
              </p>
              <div className="mt-4 space-y-2 rounded-xl border border-[#1E2532] bg-[#0B0E14] p-3 text-[11px] font-mono">
                <div className="flex justify-between"><span>Makan &amp; Minum</span><span className="text-[#00C076]">64%</span></div>
                <div className="flex justify-between"><span>Transportasi</span><span className="text-amber-400">86%</span></div>
                <div className="flex justify-between"><span>Hiburan &amp; Jajan</span><span className="text-[#FF4D4F]">104% (Over)</span></div>
              </div>
            </div>

            {/* Fitur 3 */}
            <div className="rounded-2xl border border-[#1E2532] bg-[#111621] p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-[#2962FF]/15 p-2 text-[#2962FF]"><Lock className="h-4 w-4" /></span>
                <button
                  type="button"
                  onClick={() => setPrivacyMode((v) => !v)}
                  className="font-mono text-[11px] text-[#00C076] hover:underline"
                >
                  {privacyMode ? 'Tampilkan' : 'Tes Sensor'}
                </button>
              </div>
              <h3 className="mt-4 font-semibold text-white">Mode Privasi Layar</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Sembunyikan seluruh nominal sensitif sekali klik saat membuka dashboard di tempat umum atau kafe.
              </p>
              <div className="mt-4 flex items-center justify-between rounded-xl border border-[#1E2532] bg-[#0B0E14] p-3 font-mono text-xs">
                <span className="text-slate-400">Saldo BCA Utama</span>
                <span className="font-bold text-white">{privacyMode ? 'Rp •••••••' : 'Rp 28.500.000'}</span>
              </div>
            </div>

            {/* Fitur 4 */}
            <div className="rounded-2xl border border-[#1E2532] bg-[#111621] p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-[#00C076]/10 p-2 text-[#00C076]"><Repeat className="h-4 w-4" /></span>
                <span className="font-mono text-[11px] text-slate-400">TERSTRUKTUR</span>
              </div>
              <h3 className="mt-4 font-semibold text-white">Transaksi Berulang &amp; Split</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Catat pos rutin seperti gaji, internet, dan cicilan, atau pecah satu transaksi belanja ke beberapa kategori.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 rounded-xl border border-[#1E2532] bg-[#0B0E14] p-3 text-[11px] font-mono">
                <span className="rounded bg-[#00C076]/15 px-2 py-0.5 text-[#00C076]">Bulanan: WiFi 350rb</span>
                <span className="rounded bg-[#2962FF]/15 px-2 py-0.5 text-[#2962FF]">Split: 2 Kategori</span>
              </div>
            </div>

            {/* Fitur 5 */}
            <div className="rounded-2xl border border-[#1E2532] bg-[#111621] p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-[#2962FF]/15 p-2 text-[#2962FF]"><Target className="h-4 w-4" /></span>
                <span className="font-mono text-[11px] text-[#2962FF]">TARGET &amp; ASET</span>
              </div>
              <h3 className="mt-4 font-semibold text-white">Hutang, Target &amp; Aset Emas/RDN</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Lacak progres dana darurat, catatan pinjaman teman, hingga portofolio RDN atau tabungan emas.
              </p>
              <div className="mt-4 rounded-xl border border-[#1E2532] bg-[#0B0E14] p-3 text-[11px] font-mono">
                <div className="flex justify-between text-white"><span>Dana Darurat</span><span>68%</span></div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#1E2532]">
                  <div className="h-full w-[68%] bg-[#2962FF]" />
                </div>
                <p className="mt-1.5 text-slate-400">Piutang aktif: Rp 1.500.000</p>
              </div>
            </div>

            {/* Fitur 6 */}
            <div className="rounded-2xl border border-[#1E2532] bg-[#111621] p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-[#00C076]/10 p-2 text-[#00C076]"><FileSpreadsheet className="h-4 w-4" /></span>
                <span className="font-mono text-[11px] text-slate-400">DARK PWA / APK</span>
              </div>
              <h3 className="mt-4 font-semibold text-white">Rekap, Rekonsiliasi &amp; Backup</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Cocokkan saldo fisik dengan mutasi bank, pantau rekap tahunan, dan jalankan dalam mode gelap di web maupun HP.
              </p>
              <div className="mt-4 flex items-center justify-between rounded-xl border border-[#1E2532] bg-[#0B0E14] p-3 font-mono text-[11px] text-slate-300">
                <span className="inline-flex items-center gap-1.5"><RefreshCw className="h-3.5 w-3.5 text-[#00C076]" /> Sinkron Saldo</span>
                <span className="text-[#00C076]">Siap Backup</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION CARA KERJA & MULAI PAKAI */}
      <section id="cara-kerja" className="border-t border-[#1E2532] bg-[#0E121A] py-16">
        <div className="mx-auto max-w-6xl px-4 space-y-14">
          {/* Alur Pemakaian 3 Langkah */}
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#00C076]">Cara Kerja</p>
            <h2 className="mt-2 text-2xl font-bold text-white">Alur pencatatan harian dalam 3 langkah</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {DAILY_STEPS.map((item) => (
                <div key={item.step} className="rounded-2xl border border-[#1E2532] bg-[#111621] p-5">
                  <span className="font-mono text-xs font-bold text-[#00C076]">LANGKAH {item.step}</span>
                  <h3 className="mt-2 font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Langkah Setup 4 Nomor */}
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#2962FF]">Mulai Pakai</p>
            <h2 className="mt-2 text-2xl font-bold text-white">Setup pribadi dari nol sampai online</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SETUP_STEPS.map((s) => (
                <div key={s.no} className="relative rounded-2xl border border-[#1E2532] bg-[#111621] p-5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2962FF]/15 font-mono text-xs font-bold text-[#2962FF]">
                    {s.no}
                  </div>
                  <h3 className="mt-3 font-semibold text-white">{s.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECTION TECH STACK, FAQ & CTA PENUTUP */}
      <section id="faq" className="border-t border-[#1E2532] py-16">
        <div className="mx-auto max-w-4xl px-4 space-y-14">
          {/* Tech Stack */}
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-400">Dibangun Dengan Stack Modern</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2.5">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1E2532] bg-[#111621] px-3.5 py-1.5 font-mono text-xs text-slate-300"
                >
                  <Layers className="h-3 w-3 text-[#00C076]" />
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="mb-6 text-center text-2xl font-bold text-white">Pertanyaan yang Sering Ditanyakan</h2>
            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="rounded-xl border border-[#1E2532] bg-[#111621]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-white"
                    >
                      <span>{item.q}</span>
                      <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition ${isOpen ? 'rotate-180 text-[#00C076]' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#1E2532] px-5 py-3.5 text-xs leading-relaxed text-slate-400">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Penutup */}
          <div className="rounded-2xl border border-[#00C076]/30 bg-gradient-to-br from-[#111621] to-[#0B0E14] p-8 text-center">
            <div className="mx-auto mb-3 inline-flex items-center gap-1.5 font-mono text-xs text-[#00C076]">
              <CheckCircle2 className="h-4 w-4" /> SIAP DIPAKAI SEKARANG
            </div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Mulai rapikan arus kas pribadimu hari ini.
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-slate-400 sm:text-sm">
              Coba langsung di Mode Demo atau masuk ke dashboard untuk mulai mencatat transaksi pertamamu.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-[#00C076] px-6 py-3 text-sm font-semibold text-[#0B0E14] hover:bg-[#00d684] transition"
              >
                Buka Dashboard <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-xl border border-[#1E2532] bg-[#111621] px-6 py-3 text-sm font-medium text-white hover:border-slate-600 transition"
              >
                Coba Mode Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#1E2532] py-6 text-center font-mono text-xs text-slate-500">
        KasBit © 2026 • Terminal Arus Kas Pribadi (Next.js, Tailwind CSS &amp; Supabase)
      </footer>
    </div>
  );
}
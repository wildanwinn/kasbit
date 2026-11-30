'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell
} from 'recharts';
import { ArrowLeft, Plus, ArrowUpRight, ArrowDownRight, Wallet, Target } from 'lucide-react';
import {
  DEMO_WALLETS, DEMO_GOALS, DEMO_TRANSACTIONS, formatIDR,
  type DemoWallet, type DemoTransaction
} from '@/lib/format';

const MONTHLY_DATA = [
  { month: 'Sep', income: 11500000, expense: 6200000 },
  { month: 'Okt', income: 12000000, expense: 5800000 },
  { month: 'Nov', income: 13200000, expense: 7100000 },
  { month: 'Des', income: 15800000, expense: 8400000 },
  { month: 'Jan', income: 13500000, expense: 4900000 },
  { month: 'Feb', income: 14920000, expense: 4210000 },
];

const PIE_COLORS = ['#00C076', '#2962FF', '#F59E0B', '#64748B'];

export default function DemoPage() {
  const [wallets, setWallets] = useState<DemoWallet[]>(() => DEMO_WALLETS.map((w) => ({ ...w })));
  const [transactions, setTransactions] = useState<DemoTransaction[]>(() => DEMO_TRANSACTIONS.map((t) => ({ ...t })));
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [walletId, setWalletId] = useState<string>(wallets[0].id);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  const totalNetWorth = wallets.reduce((sum, w) => sum + w.balance, 0);
  const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const netCashflow = totalIncome - totalExpense;

  const handleSimulasiCatat = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(amount);
    if (!num || num <= 0) return;

    const targetWallet = wallets.find((w) => w.id === walletId);
    if (!targetWallet) return;

    setWallets((prev) =>
      prev.map((w) =>
        w.id === walletId
          ? { ...w, balance: type === 'income' ? w.balance + num : w.balance - num }
          : w
      )
    );

    setTransactions((prev) => [
      {
        id: `demo-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        category: type === 'income' ? 'Pemasukan' : 'Pengeluaran',
        wallet: targetWallet.name,
        type,
        amount: num,
        note: note.trim() || (type === 'income' ? 'Pemasukan Simulasi' : 'Pengeluaran Simulasi'),
      },
      ...prev,
    ]);

    setAmount('');
    setNote('');
  };

  return (
    <div className="min-h-screen bg-[#0B0E14] text-slate-200">
      {/* Banner Demo */}
      <div className="border-b border-[#1E2532] bg-[#2962FF]/15 px-4 py-2 text-xs">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <Link href="/" className="inline-flex items-center gap-1 text-slate-300 hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" /> Kembali
            </Link>
            <span className="font-mono font-semibold text-[#2962FF]">MODE DEMO INTERAKTIF</span>
            <span className="hidden text-slate-400 sm:inline">Coba catat transaksi di bawah untuk melihat saldo &amp; mutasi berubah.</span>
          </div>
          <Link href="/login" className="rounded bg-[#00C076] px-3 py-1 font-semibold text-[#0B0E14] hover:bg-[#00d684]">
            Simpan Data? Daftar Gratis
          </Link>
        </div>
      </div>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        {/* 4 KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#1E2532] bg-[#111621] p-4">
            <p className="text-xs text-slate-400">TOTAL NET WORTH</p>
            <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">{formatIDR(totalNetWorth)}</p>
            <span className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-[#00C076]">
              <ArrowUpRight className="h-3.5 w-3.5" /> {wallets.length} dompet aktif
            </span>
          </div>
          <div className="rounded-2xl border border-[#1E2532] bg-[#111621] p-4">
            <p className="text-xs text-slate-400">PEMASUKAN (SIMULASI)</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#00C076] tabular-nums">+{formatIDR(totalIncome)}</p>
            <span className="mt-1 block font-mono text-xs text-slate-500">Arus masuk tercatat</span>
          </div>
          <div className="rounded-2xl border border-[#1E2532] bg-[#111621] p-4">
            <p className="text-xs text-slate-400">PENGELUARAN (SIMULASI)</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#FF4D4F] tabular-nums">-{formatIDR(totalExpense)}</p>
            <span className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-slate-400">
              <ArrowDownRight className="h-3.5 w-3.5 text-[#FF4D4F]" /> Terpantau
            </span>
          </div>
          <div className="rounded-2xl border border-[#1E2532] bg-[#111621] p-4">
            <p className="text-xs text-slate-400">SELISIH ARUS KAS</p>
            <p className={`mt-1 font-mono text-2xl font-bold tabular-nums ${netCashflow >= 0 ? 'text-[#00C076]' : 'text-[#FF4D4F]'}`}>
              {netCashflow >= 0 ? '+' : ''}{formatIDR(netCashflow)}
            </p>
            <span className="mt-1 block font-mono text-xs text-slate-500">Net cashflow</span>
          </div>
        </div>

        {/* Form Simulasi Input Cepat */}
        <form onSubmit={handleSimulasiCatat} className="grid gap-3 rounded-2xl border border-[#1E2532] bg-[#111621] p-4 md:grid-cols-5">
          <select
            value={type}
            onChange={(e) => setType(e.target.value as 'income' | 'expense')}
            className="rounded-xl border border-[#1E2532] bg-[#0B0E14] px-3 py-2 text-sm text-white outline-none focus:border-[#00C076]"
          >
            <option value="expense">Pengeluaran (-)</option>
            <option value="income">Pemasukan (+)</option>
          </select>
          <select
            value={walletId}
            onChange={(e) => setWalletId(e.target.value)}
            className="rounded-xl border border-[#1E2532] bg-[#0B0E14] px-3 py-2 text-sm text-white outline-none focus:border-[#00C076]"
          >
            {wallets.map((w) => (
              <option key={w.id} value={w.id}>{w.name}</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Nominal (mis: 50000)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            className="rounded-xl border border-[#1E2532] bg-[#0B0E14] px-3 py-2 font-mono text-sm text-white outline-none focus:border-[#00C076]"
          />
          <input
            type="text"
            placeholder="Catatan (mis: Kopi)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="rounded-xl border border-[#1E2532] bg-[#0B0E14] px-3 py-2 text-sm text-white outline-none focus:border-[#00C076]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#00C076] px-4 py-2 text-sm font-semibold text-[#0B0E14] hover:bg-[#00d684]"
          >
            <Plus className="h-4 w-4" /> Simulasi Catat
          </button>
        </form>

        {/* Grafik Arus Kas 6 Bulan & Komposisi Dompet */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#1E2532] bg-[#111621] p-5 lg:col-span-2">
            <h2 className="mb-4 font-mono text-xs uppercase tracking-wider text-slate-400">Tren Arus Kas 6 Bulan</h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MONTHLY_DATA}>
                  <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
                  <YAxis stroke="#64748B" fontSize={11} tickFormatter={(v) => `${v / 1000000}jt`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0B0E14', borderColor: '#1E2532', borderRadius: 8 }}
                    formatter={(value: unknown) => formatIDR(Number(value ?? 0))}
                  />
                  <Area type="monotone" dataKey="income" name="Pemasukan" stroke="#00C076" fill="#00C076" fillOpacity={0.15} strokeWidth={2} />
                  <Area type="monotone" dataKey="expense" name="Pengeluaran" stroke="#FF4D4F" fill="#FF4D4F" fillOpacity={0.12} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-[#1E2532] bg-[#111621] p-5">
            <h2 className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-400">Komposisi Aset</h2>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={wallets} dataKey="balance" nameKey="name" innerRadius={45} outerRadius={70} paddingAngle={3}>
                    {wallets.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0B0E14', borderColor: '#1E2532', borderRadius: 8 }}
                    formatter={(value: unknown) => formatIDR(Number(value ?? 0))}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 space-y-2">
              {wallets.map((w, i) => (
                <div key={w.id} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-slate-300">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                    {w.name}
                  </span>
                  <span className="font-mono font-medium text-white tabular-nums">{formatIDR(w.balance)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Target Tabungan & Mutasi Terakhir */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#1E2532] bg-[#111621] p-5">
            <h2 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
              <Target className="h-4 w-4 text-[#2962FF]" /> Target Tabungan
            </h2>
            <div className="space-y-4">
              {DEMO_GOALS.map((g) => {
                const pct = Math.min(100, Math.round((g.current_amount / g.target_amount) * 100));
                return (
                  <div key={g.id} className="rounded-xl border border-[#1E2532] bg-[#0B0E14] p-3">
                    <div className="flex justify-between text-xs font-medium text-white">
                      <span>{g.title}</span>
                      <span className="font-mono text-[#00C076]">{pct}%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#1E2532]">
                      <div className="h-full bg-[#2962FF]" style={{ width: `${pct}%` }} />
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] text-slate-400">
                      {formatIDR(g.current_amount)} / {formatIDR(g.target_amount)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-[#1E2532] bg-[#111621] p-5 lg:col-span-2">
            <h2 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
              <Wallet className="h-4 w-4 text-[#00C076]" /> Mutasi Terakhir (Live Tape)
            </h2>
            <div className="divide-y divide-[#1E2532]">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between py-2.5 text-sm">
                  <div>
                    <p className="font-medium text-white">{tx.note}</p>
                    <p className="font-mono text-[11px] text-slate-500">
                      {tx.date} • {tx.wallet} • {tx.category}
                    </p>
                  </div>
                  <span
                    className={`font-mono font-semibold tabular-nums ${
                      tx.type === 'income' ? 'text-[#00C076]' : tx.type === 'expense' ? 'text-[#FF4D4F]' : 'text-[#2962FF]'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : tx.type === 'expense' ? '-' : ''}
                    {formatIDR(tx.amount)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
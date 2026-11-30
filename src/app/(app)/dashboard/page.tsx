'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell
} from 'recharts';
import { ArrowUpRight, ArrowDownRight, Target, Wallet as WalletIcon } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { formatIDR } from '@/lib/format';
import type { Category, SavingGoal, Transaction, Wallet } from '@/types/database';

const PIE_COLORS = ['#00C076', '#2962FF', '#F59E0B', '#64748B', '#EC4899'];

export default function DashboardPage() {
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [goals, setGoals] = useState<SavingGoal[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const loadData = useCallback(async () => {
    const [{ data: w }, { data: c }, { data: g }, { data: t }] = await Promise.all([
      supabase.from('wallets').select('*').order('created_at'),
      supabase.from('categories').select('*'),
      supabase.from('saving_goals').select('*'),
      supabase.from('transactions').select('*').order('transaction_date', { ascending: false }).order('created_at', { ascending: false }),
    ]);
    setWallets(w ?? []);
    setCategories(c ?? []);
    setGoals(g ?? []);
    setTransactions(t ?? []);
  }, []);

  useEffect(() => {
    loadData();
    const handler = () => loadData();
    window.addEventListener('kasbit-updated', handler);
    return () => window.removeEventListener('kasbit-updated', handler);
  }, [loadData]);

  const currentMonth = new Date().toISOString().slice(0, 7);
  const monthTx = transactions.filter((t) => t.transaction_date.startsWith(currentMonth));
  const totalWorth = wallets.reduce((s, w) => s + Number(w.balance), 0);
  const monthIncome = monthTx.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0);
  const monthExpense = monthTx.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0);
  const netMonth = monthIncome - monthExpense;

  // Hitung Arus Kas 6 Bulan Terakhir
  const monthlySeries = Array.from({ length: 6 }).map((_, idx) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (5 - idx));
    const key = d.toISOString().slice(0, 7);
    const label = d.toLocaleDateString('id-ID', { month: 'short' });
    const list = transactions.filter((t) => t.transaction_date.startsWith(key));
    return {
      month: label,
      income: list.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0),
      expense: list.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0),
    };
  });

  const budgetCats = categories.filter((c) => c.type === 'expense' && Number(c.monthly_budget) > 0);
  const walletMap = Object.fromEntries(wallets.map((w) => [w.id, w.name]));

  return (
    <div className="space-y-6">
      {/* 4 KPI */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#1E222D] bg-[#131722] p-4">
          <p className="text-xs text-slate-400">TOTAL SALDO (NET WORTH)</p>
          <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">{formatIDR(totalWorth)}</p>
          <span className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-[#00C076]">
            <ArrowUpRight className="h-3.5 w-3.5" /> {wallets.length} dompet
          </span>
        </div>
        <div className="rounded-xl border border-[#1E222D] bg-[#131722] p-4">
          <p className="text-xs text-slate-400">PEMASUKAN BULAN INI</p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#00C076] tabular-nums">+{formatIDR(monthIncome)}</p>
          <span className="mt-1 block font-mono text-xs text-slate-500">{currentMonth}</span>
        </div>
        <div className="rounded-xl border border-[#1E222D] bg-[#131722] p-4">
          <p className="text-xs text-slate-400">PENGELUARAN BULAN INI</p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#FF4D4F] tabular-nums">-{formatIDR(monthExpense)}</p>
          <span className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-slate-400">
            <ArrowDownRight className="h-3.5 w-3.5 text-[#FF4D4F]" /> {monthTx.filter((t) => t.type === 'expense').length} transaksi
          </span>
        </div>
        <div className="rounded-xl border border-[#1E222D] bg-[#131722] p-4">
          <p className="text-xs text-slate-400">SELISIH BULAN INI</p>
          <p className={`mt-1 font-mono text-2xl font-bold tabular-nums ${netMonth >= 0 ? 'text-[#00C076]' : 'text-[#FF4D4F]'}`}>
            {netMonth >= 0 ? '+' : ''}{formatIDR(netMonth)}
          </p>
          <span className="mt-1 block font-mono text-xs text-slate-500">Surplus / Defisit</span>
        </div>
      </div>

      {/* Grafik Arus Kas 6 Bulan & Komposisi Dompet */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-[#1E222D] bg-[#131722] p-5 lg:col-span-2">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-wider text-slate-400">Arus Kas 6 Bulan</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySeries}>
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={11} tickFormatter={(v) => `${Math.round(v / 1000000)}jt`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0B0E14', borderColor: '#1E222D', borderRadius: 8 }}
                  formatter={(value: unknown) => formatIDR(Number(value ?? 0))}
                />
                <Area type="monotone" dataKey="income" name="Pemasukan" stroke="#00C076" fill="#00C076" fillOpacity={0.15} strokeWidth={2} />
                <Area type="monotone" dataKey="expense" name="Pengeluaran" stroke="#FF4D4F" fill="#FF4D4F" fillOpacity={0.12} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-[#1E222D] bg-[#131722] p-5">
          <h2 className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-400">Komposisi Dompet</h2>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={wallets.filter((w) => Number(w.balance) > 0)}
                  dataKey="balance"
                  nameKey="name"
                  innerRadius={42}
                  outerRadius={68}
                  paddingAngle={3}
                >
                  {wallets.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0B0E14', borderColor: '#1E222D', borderRadius: 8 }}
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
                <span className="font-mono font-medium text-white tabular-nums">{formatIDR(Number(w.balance))}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Budget, Target Tabungan & Mutasi Terakhir */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 rounded-xl border border-[#1E222D] bg-[#131722] p-5">
          <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
            <Target className="h-4 w-4 text-[#2962FF]" /> Budget & Target Tabungan
          </h2>

          {budgetCats.map((cat) => {
            const spent = monthTx
              .filter((t) => t.type === 'expense' && t.category_id === cat.id)
              .reduce((s, t) => s + Number(t.amount), 0);
            const pct = Math.min(100, Math.round((spent / Number(cat.monthly_budget)) * 100));
            return (
              <div key={cat.id} className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-300">{cat.name}</span>
                  <span className={`font-mono ${pct >= 90 ? 'text-[#FF4D4F]' : 'text-slate-400'}`}>
                    {formatIDR(spent)} / {formatIDR(Number(cat.monthly_budget))}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#0B0E14]">
                  <div className={`h-full ${pct >= 90 ? 'bg-[#FF4D4F]' : 'bg-[#00C076]'}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}

          {goals.length > 0 && (
            <div className="border-t border-[#1E222D] pt-3 space-y-2.5">
              {goals.map((g) => {
                const pct = Math.min(100, Math.round((Number(g.current_amount) / Number(g.target_amount)) * 100));
                return (
                  <div key={g.id} className="rounded-lg border border-[#1E222D] bg-[#0B0E14] p-2.5 text-xs">
                    <div className="flex justify-between font-medium text-white">
                      <span>{g.title}</span>
                      <span className="font-mono text-[#2962FF]">{pct}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#1E222D]">
                      <div className="h-full bg-[#2962FF]" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-[#1E222D] bg-[#131722] p-5 lg:col-span-2">
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
            <WalletIcon className="h-4 w-4 text-[#00C076]" /> Mutasi Terakhir
          </h2>
          {transactions.length === 0 ? (
            <p className="py-10 text-center text-xs text-slate-500">Belum ada transaksi. Klik tombol + Catat di kanan atas.</p>
          ) : (
            <div className="divide-y divide-[#1E222D]">
              {transactions.slice(0, 7).map((tx) => (
                <div key={tx.id} className="flex items-center justify-between py-2.5 text-sm">
                  <div>
                    <p className="font-medium text-white">{tx.note || 'Tanpa catatan'}</p>
                    <p className="font-mono text-[11px] text-slate-500">
                      {tx.transaction_date} • {walletMap[tx.wallet_id] ?? 'Dompet'}
                    </p>
                  </div>
                  <span
                    className={`font-mono font-semibold tabular-nums ${
                      tx.type === 'income' ? 'text-[#00C076]' : tx.type === 'expense' ? 'text-[#FF4D4F]' : 'text-[#2962FF]'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : tx.type === 'expense' ? '-' : ''}
                    {formatIDR(Number(tx.amount))}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
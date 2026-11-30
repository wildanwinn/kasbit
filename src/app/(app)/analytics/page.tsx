'use client';

import { useCallback, useEffect, useState } from 'react';
import { Plus, Trash2, Wallet as WalletIcon, Target, Tags } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { formatIDR } from '@/lib/format';
import type { Category, SavingGoal, Wallet, WalletType } from '@/types/database';

export default function AnalyticsPage() {
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [goals, setGoals] = useState<SavingGoal[]>([]);

  const [wName, setWName] = useState('');
  const [wType, setWType] = useState<WalletType>('bank');
  const [wBalance, setWBalance] = useState('');

  const [cName, setCName] = useState('');
  const [cType, setCType] = useState<'income' | 'expense'>('expense');
  const [cBudget, setCBudget] = useState('');

  const [gTitle, setGTitle] = useState('');
  const [gTarget, setGTarget] = useState('');

  const loadAll = useCallback(async () => {
    const [{ data: w }, { data: c }, { data: g }] = await Promise.all([
      supabase.from('wallets').select('*').order('created_at'),
      supabase.from('categories').select('*').order('name'),
      supabase.from('saving_goals').select('*'),
    ]);
    setWallets(w ?? []);
    setCategories(c ?? []);
    setGoals(g ?? []);
  }, []);

  useEffect(() => {
    loadAll();
    const handler = () => loadAll();
    window.addEventListener('kasbit-updated', handler);
    return () => window.removeEventListener('kasbit-updated', handler);
  }, [loadAll]);

  const addWallet = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user || !wName.trim()) return;
    await supabase.from('wallets').insert({
      user_id: user.id, name: wName.trim(), type: wType, balance: Number(wBalance) || 0,
    });
    setWName(''); setWBalance('');
    window.dispatchEvent(new Event('kasbit-updated'));
  };

  const addCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user || !cName.trim()) return;
    await supabase.from('categories').insert({
      user_id: user.id, name: cName.trim(), type: cType, monthly_budget: Number(cBudget) || 0,
    });
    setCName(''); setCBudget('');
    window.dispatchEvent(new Event('kasbit-updated'));
  };

  const addGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user || !gTitle.trim() || !Number(gTarget)) return;
    await supabase.from('saving_goals').insert({
      user_id: user.id, title: gTitle.trim(), target_amount: Number(gTarget), current_amount: 0,
    });
    setGTitle(''); setGTarget('');
    window.dispatchEvent(new Event('kasbit-updated'));
  };

  const topupGoal = async (goal: SavingGoal, addAmt: number) => {
    await supabase.from('saving_goals').update({ current_amount: Number(goal.current_amount) + addAmt }).eq('id', goal.id);
    window.dispatchEvent(new Event('kasbit-updated'));
  };

  return (
    <div className="space-y-8">
      {/* 1. Manajemen Dompet */}
      <section className="rounded-xl border border-[#1E222D] bg-[#131722] p-5">
        <h2 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
          <WalletIcon className="h-4 w-4 text-[#00C076]" /> Sumber Dana & Dompet
        </h2>
        <form onSubmit={addWallet} className="mb-4 grid gap-2 sm:grid-cols-4">
          <input placeholder="Nama Dompet (mis: Mandiri)" value={wName} onChange={(e) => setWName(e.target.value)} required className="rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-2 text-xs text-white" />
          <select value={wType} onChange={(e) => setWType(e.target.value as WalletType)} className="rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-2 text-xs text-white">
            <option value="bank">Bank</option>
            <option value="ewallet">E-Wallet</option>
            <option value="cash">Tunai</option>
            <option value="investment">Investasi / RDN</option>
          </select>
          <input type="number" placeholder="Saldo Awal (Rp)" value={wBalance} onChange={(e) => setWBalance(e.target.value)} className="rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-2 font-mono text-xs text-white" />
          <button type="submit" className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#00C076] px-3 py-2 text-xs font-semibold text-[#0B0E14]">
            <Plus className="h-3.5 w-3.5" /> Tambah Dompet
          </button>
        </form>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {wallets.map((w) => (
            <div key={w.id} className="flex items-center justify-between rounded-lg border border-[#1E222D] bg-[#0B0E14] p-3">
              <div>
                <p className="text-xs font-semibold text-white">{w.name}</p>
                <p className="font-mono text-sm font-bold text-[#00C076] tabular-nums">{formatIDR(Number(w.balance))}</p>
                <span className="font-mono text-[10px] uppercase text-slate-500">{w.type}</span>
              </div>
              <button onClick={async () => { await supabase.from('wallets').delete().eq('id', w.id); loadAll(); }} className="text-slate-500 hover:text-[#FF4D4F]">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Target Tabungan */}
      <section className="rounded-xl border border-[#1E222D] bg-[#131722] p-5">
        <h2 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
          <Target className="h-4 w-4 text-[#2962FF]" /> Target Tabungan
        </h2>
        <form onSubmit={addGoal} className="mb-4 grid gap-2 sm:grid-cols-3">
          <input placeholder="Nama Target (mis: Dana Darurat)" value={gTitle} onChange={(e) => setGTitle(e.target.value)} required className="rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-2 text-xs text-white" />
          <input type="number" placeholder="Target Nominal (Rp)" value={gTarget} onChange={(e) => setGTarget(e.target.value)} required className="rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-2 font-mono text-xs text-white" />
          <button type="submit" className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#2962FF] px-3 py-2 text-xs font-semibold text-white">
            <Plus className="h-3.5 w-3.5" /> Buat Target
          </button>
        </form>
        <div className="grid gap-3 md:grid-cols-2">
          {goals.map((g) => {
            const pct = Math.min(100, Math.round((Number(g.current_amount) / Number(g.target_amount)) * 100));
            return (
              <div key={g.id} className="rounded-lg border border-[#1E222D] bg-[#0B0E14] p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">{g.title}</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => topupGoal(g, 500000)} className="rounded bg-[#00C076]/15 px-2 py-0.5 font-mono text-[11px] text-[#00C076] hover:bg-[#00C076]/25">
                      +500rb
                    </button>
                    <button onClick={async () => { await supabase.from('saving_goals').delete().eq('id', g.id); loadAll(); }} className="text-slate-500 hover:text-[#FF4D4F]">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#1E222D]">
                  <div className="h-full bg-[#2962FF]" style={{ width: `${pct}%` }} />
                </div>
                <p className="font-mono text-xs text-slate-400">
                  {formatIDR(Number(g.current_amount))} / {formatIDR(Number(g.target_amount))} ({pct}%)
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Kategori & Budget */}
      <section className="rounded-xl border border-[#1E222D] bg-[#131722] p-5">
        <h2 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
          <Tags className="h-4 w-4 text-amber-400" /> Kategori & Batas Budget Bulanan
        </h2>
        <form onSubmit={addCategory} className="mb-4 grid gap-2 sm:grid-cols-4">
          <input placeholder="Nama Kategori" value={cName} onChange={(e) => setCName(e.target.value)} required className="rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-2 text-xs text-white" />
          <select value={cType} onChange={(e) => setCType(e.target.value as 'income' | 'expense')} className="rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-2 text-xs text-white">
            <option value="expense">Pengeluaran</option>
            <option value="income">Pemasukan</option>
          </select>
          <input type="number" placeholder="Budget/Bln (opsional)" value={cBudget} onChange={(e) => setCBudget(e.target.value)} className="rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-2 font-mono text-xs text-white" />
          <button type="submit" className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-2 text-xs font-semibold text-[#00C076] hover:border-[#00C076]">
            <Plus className="h-3.5 w-3.5" /> Tambah Kategori
          </button>
        </form>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <div key={c.id} className="flex items-center gap-2 rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-1.5 text-xs">
              <span className={c.type === 'income' ? 'text-[#00C076]' : 'text-slate-200'}>{c.name}</span>
              {Number(c.monthly_budget) > 0 && (
                <span className="font-mono text-[10px] text-slate-500">({formatIDR(Number(c.monthly_budget))})</span>
              )}
              <button onClick={async () => { await supabase.from('categories').delete().eq('id', c.id); loadAll(); }} className="text-slate-500 hover:text-[#FF4D4F]">
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
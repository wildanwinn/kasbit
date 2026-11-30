'use client';

import { useCallback, useEffect, useState } from 'react';
import { Trash2, Search } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { deleteTransaction } from '@/lib/finance';
import { formatIDR } from '@/lib/format';
import type { Category, Transaction, Wallet } from '@/types/database';

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [filter, setFilter] = useState<'all' | 'income' | 'expense' | 'transfer'>('all');
  const [query, setQuery] = useState('');

  const loadData = useCallback(async () => {
    const [{ data: t }, { data: w }, { data: c }] = await Promise.all([
      supabase.from('transactions').select('*').order('transaction_date', { ascending: false }).order('created_at', { ascending: false }),
      supabase.from('wallets').select('*'),
      supabase.from('categories').select('*'),
    ]);
    setTransactions(t ?? []);
    setWallets(w ?? []);
    setCategories(c ?? []);
  }, []);

  useEffect(() => {
    loadData();
    const handler = () => loadData();
    window.addEventListener('kasbit-updated', handler);
    return () => window.removeEventListener('kasbit-updated', handler);
  }, [loadData]);

  const walletMap = Object.fromEntries(wallets.map((w) => [w.id, w.name]));
  const catMap = Object.fromEntries(categories.map((c) => [c.id, c.name]));

  const filtered = transactions.filter((tx) => {
    if (filter !== 'all' && tx.type !== filter) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      const noteMatch = (tx.note ?? '').toLowerCase().includes(q);
      const walletMatch = (walletMap[tx.wallet_id] ?? '').toLowerCase().includes(q);
      return noteMatch || walletMatch;
    }
    return true;
  });

  const handleDelete = async (tx: Transaction) => {
    if (!confirm('Hapus transaksi ini? Saldo dompet akan otomatis dikembalikan.')) return;
    await deleteTransaction(tx);
    window.dispatchEvent(new Event('kasbit-updated'));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'income', 'expense', 'transfer'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                filter === tab
                  ? 'border-[#00C076] bg-[#00C076]/10 text-[#00C076]'
                  : 'border-[#1E222D] bg-[#131722] text-slate-400 hover:text-white'
              }`}
            >
              {tab === 'all' ? 'Semua' : tab === 'income' ? 'Pemasukan' : tab === 'expense' ? 'Pengeluaran' : 'Transfer'}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Cari catatan / dompet..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-lg border border-[#1E222D] bg-[#131722] py-1.5 pr-3 pl-9 text-xs text-white outline-none focus:border-[#00C076]"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#1E222D] bg-[#131722]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-[#1E222D] bg-[#0B0E14] font-mono text-[11px] uppercase text-slate-400">
            <tr>
              <th className="px-4 py-3">Tanggal</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3">Catatan</th>
              <th className="px-4 py-3">Dompet</th>
              <th className="px-4 py-3 text-right">Nominal</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1E222D]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-slate-500">Tidak ada data transaksi.</td>
              </tr>
            ) : (
              filtered.map((tx) => (
                <tr key={tx.id} className="hover:bg-[#0B0E14]/50">
                  <td className="px-4 py-3 font-mono text-slate-400">{tx.transaction_date}</td>
                  <td className="px-4 py-3 text-slate-300">
                    {tx.type === 'transfer' ? 'Transfer' : catMap[tx.category_id ?? ''] ?? '-'}
                  </td>
                  <td className="px-4 py-3 font-medium text-white">{tx.note || '-'}</td>
                  <td className="px-4 py-3 text-slate-300">
                    {walletMap[tx.wallet_id] ?? '-'}
                    {tx.type === 'transfer' && tx.to_wallet_id ? ` → ${walletMap[tx.to_wallet_id] ?? ''}` : ''}
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-mono font-semibold tabular-nums ${
                      tx.type === 'income' ? 'text-[#00C076]' : tx.type === 'expense' ? 'text-[#FF4D4F]' : 'text-[#2962FF]'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : tx.type === 'expense' ? '-' : ''}
                    {formatIDR(Number(tx.amount))}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => handleDelete(tx)} className="text-slate-500 hover:text-[#FF4D4F]">
                      <Trash2 className="h-4 w-4 inline" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
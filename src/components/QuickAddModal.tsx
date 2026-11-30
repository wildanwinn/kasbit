'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { recordTransaction } from '@/lib/finance';
import type { Category, TransactionType, Wallet } from '@/types/database';

export default function QuickAddModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [type, setType] = useState<TransactionType>('expense');
  const [walletId, setWalletId] = useState('');
  const [toWalletId, setToWalletId] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    (async () => {
      const [{ data: w }, { data: c }] = await Promise.all([
        supabase.from('wallets').select('*').order('created_at'),
        supabase.from('categories').select('*').order('name'),
      ]);
      if (w && w.length > 0) {
        setWallets(w);
        setWalletId(w[0].id);
        setToWalletId(w[1]?.id ?? w[0].id);
      }
      if (c) setCategories(c);
    })();
  }, [isOpen]);

  const filteredCats = categories.filter((c) => c.type === (type === 'income' ? 'income' : 'expense'));

  useEffect(() => {
    if (filteredCats.length > 0) setCategoryId(filteredCats[0].id);
  }, [type, categories.length]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(amount);
    if (!num || num <= 0 || !walletId) return;
    if (type === 'transfer' && walletId === toWalletId) return alert('Dompet tujuan harus berbeda.');

    setSaving(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      await recordTransaction({
        userId: user.id,
        walletId,
        toWalletId: type === 'transfer' ? toWalletId : null,
        categoryId: type === 'transfer' ? null : categoryId,
        type,
        amount: num,
        note: note.trim(),
        transactionDate: date,
      });
      window.dispatchEvent(new Event('kasbit-updated'));
      setAmount('');
      setNote('');
      onClose();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Gagal menyimpan transaksi.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-xl border border-[#1E222D] bg-[#131722] p-5 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold text-white">Catat Transaksi Baru</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X className="h-5 w-5" /></button>
        </div>

        <div className="mb-4 grid grid-cols-3 gap-1.5 rounded-lg border border-[#1E222D] bg-[#0B0E14] p-1">
          {(['expense', 'income', 'transfer'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`rounded-md py-1.5 text-xs font-semibold capitalize transition ${
                type === t
                  ? t === 'income' ? 'bg-[#00C076] text-[#0B0E14]' : t === 'expense' ? 'bg-[#FF4D4F] text-white' : 'bg-[#2962FF] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t === 'income' ? 'Pemasukan' : t === 'expense' ? 'Pengeluaran' : 'Transfer'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs text-slate-400">{type === 'transfer' ? 'Dari Dompet' : 'Dompet'}</label>
              <select
                value={walletId}
                onChange={(e) => setWalletId(e.target.value)}
                className="w-full rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-2 text-xs text-white outline-none focus:border-[#00C076]"
              >
                {wallets.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
              </select>
            </div>
            {type === 'transfer' ? (
              <div>
                <label className="mb-1 block text-xs text-slate-400">Ke Dompet</label>
                <select
                  value={toWalletId}
                  onChange={(e) => setToWalletId(e.target.value)}
                  className="w-full rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-2 text-xs text-white outline-none focus:border-[#00C076]"
                >
                  {wallets.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
                </select>
              </div>
            ) : (
              <div>
                <label className="mb-1 block text-xs text-slate-400">Kategori</label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-2 text-xs text-white outline-none focus:border-[#00C076]"
                >
                  {filteredCats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs text-slate-400">Nominal (Rp)</label>
              <input
                type="number"
                required
                min={1}
                placeholder="50000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-2 font-mono text-sm text-white outline-none focus:border-[#00C076]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-400">Tanggal</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-2 font-mono text-xs text-white outline-none focus:border-[#00C076]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-400">Catatan</label>
            <input
              type="text"
              placeholder="Contoh: Makan siang / Gaji bulanan"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full rounded-lg border border-[#1E222D] bg-[#0B0E14] px-3 py-2 text-sm text-white outline-none focus:border-[#00C076]"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-lg bg-[#00C076] py-2.5 text-sm font-semibold text-[#0B0E14] hover:bg-[#00d684] disabled:opacity-50"
          >
            {saving ? 'Menyimpan...' : 'Simpan Transaksi'}
          </button>
        </form>
      </div>
    </div>
  );
}
import { supabase } from './supabase';
import type { Transaction, TransactionType } from '@/types/database';

let seedPromise: Promise<void> | null = null;

export async function ensureStarterData(userId: string) {
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    const { count } = await supabase
      .from('wallets')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId);

    if ((count ?? 0) > 0) return;

    await supabase.from('wallets').insert([
      { user_id: userId, name: 'BCA Utama', type: 'bank', balance: 0 },
      { user_id: userId, name: 'E-Wallet', type: 'ewallet', balance: 0 },
      { user_id: userId, name: 'Tunai', type: 'cash', balance: 0 },
    ]);

    await supabase.from('categories').insert([
      { user_id: userId, name: 'Gaji & Usaha', type: 'income', monthly_budget: 0 },
      { user_id: userId, name: 'Bonus & Dividen', type: 'income', monthly_budget: 0 },
      { user_id: userId, name: 'Makan & Minum', type: 'expense', monthly_budget: 1500000 },
      { user_id: userId, name: 'Transportasi', type: 'expense', monthly_budget: 500000 },
      { user_id: userId, name: 'Tagihan & Cicilan', type: 'expense', monthly_budget: 1000000 },
    ]);
  })();

  try {
    await seedPromise;
  } finally {
    seedPromise = null;
  }
}

export async function recordTransaction(params: {
  userId: string;
  walletId: string;
  toWalletId?: string | null;
  categoryId?: string | null;
  type: TransactionType;
  amount: number;
  note: string;
  transactionDate: string;
}) {
  const { userId, walletId, toWalletId, categoryId, type, amount, note, transactionDate } = params;

  const { error: txErr } = await supabase.from('transactions').insert({
    user_id: userId,
    wallet_id: walletId,
    to_wallet_id: type === 'transfer' ? toWalletId || null : null,
    category_id: type === 'transfer' ? null : categoryId || null,
    type,
    amount,
    note,
    transaction_date: transactionDate,
  });
  if (txErr) throw txErr;

  const { data: src } = await supabase.from('wallets').select('balance').eq('id', walletId).single();
  if (src) {
    const newBal = type === 'income' ? Number(src.balance) + amount : Number(src.balance) - amount;
    await supabase.from('wallets').update({ balance: newBal }).eq('id', walletId);
  }

  if (type === 'transfer' && toWalletId) {
    const { data: dst } = await supabase.from('wallets').select('balance').eq('id', toWalletId).single();
    if (dst) {
      await supabase.from('wallets').update({ balance: Number(dst.balance) + amount }).eq('id', toWalletId);
    }
  }
}

export async function deleteTransaction(tx: Transaction) {
  const amt = Number(tx.amount);
  const { data: src } = await supabase.from('wallets').select('balance').eq('id', tx.wallet_id).single();
  if (src) {
    const reverted = tx.type === 'income' ? Number(src.balance) - amt : Number(src.balance) + amt;
    await supabase.from('wallets').update({ balance: reverted }).eq('id', tx.wallet_id);
  }

  if (tx.type === 'transfer' && tx.to_wallet_id) {
    const { data: dst } = await supabase.from('wallets').select('balance').eq('id', tx.to_wallet_id).single();
    if (dst) {
      await supabase.from('wallets').update({ balance: Number(dst.balance) - amt }).eq('id', tx.to_wallet_id);
    }
  }

  const { error } = await supabase.from('transactions').delete().eq('id', tx.id);
  if (error) throw error;
}
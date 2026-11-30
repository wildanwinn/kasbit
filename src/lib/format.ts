export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export interface DemoWallet {
  id: string;
  name: string;
  type: string;
  balance: number;
}

export interface DemoTransaction {
  id: string;
  date: string;
  category: string;
  wallet: string;
  type: 'income' | 'expense' | 'transfer';
  amount: number;
  note: string;
}

export const DEMO_WALLETS: DemoWallet[] = [
  { id: 'w1', name: 'BCA Utama', type: 'bank', balance: 28500000 },
  { id: 'w2', name: 'RDN Saham', type: 'investment', balance: 24000000 },
  { id: 'w3', name: 'GoPay & QRIS', type: 'ewallet', balance: 4250000 },
  { id: 'w4', name: 'Tunai', type: 'cash', balance: 1500000 },
];

export const DEMO_GOALS = [
  { id: 'g1', title: 'Dana Darurat 6x', target_amount: 50000000, current_amount: 34000000 },
  { id: 'g2', title: 'Upgrade Laptop Kerja', target_amount: 18000000, current_amount: 12500000 },
];

export const DEMO_TRANSACTIONS: DemoTransaction[] = [
  { id: 't1', date: '2026-02-25', category: 'Gaji & Bonus', wallet: 'BCA Utama', type: 'income', amount: 14500000, note: 'Gaji Bulanan' },
  { id: 't2', date: '2026-02-24', category: 'F&B', wallet: 'GoPay & QRIS', type: 'expense', amount: 45000, note: 'Makan Siang' },
  { id: 't3', date: '2026-02-23', category: 'Investasi', wallet: 'RDN Saham', type: 'transfer', amount: 3000000, note: 'Topup RDN Rutin' },
  { id: 't4', date: '2026-02-22', category: 'Tagihan', wallet: 'BCA Utama', type: 'expense', amount: 650000, note: 'Internet & Listrik' },
  { id: 't5', date: '2026-02-21', category: 'Dividen', wallet: 'RDN Saham', type: 'income', amount: 420000, note: 'Dividen BBCA' },
];
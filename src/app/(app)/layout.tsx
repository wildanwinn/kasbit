'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, ReceiptText, PieChart, Plus, LogOut } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { ensureStarterData } from '@/lib/finance';
import QuickAddModal from '@/components/QuickAddModal';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/transactions', label: 'Buku Kas', icon: ReceiptText },
  { href: '/analytics', label: 'Dompet & Target', icon: PieChart },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session) {
        router.replace('/login');
        return;
      }
      setUserEmail(session.user.email ?? '');
      await ensureStarterData(session.user.id);
      setReady(true);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) router.replace('/login');
    });
    return () => sub.subscription.unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace('/login');
  };

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0E14] font-mono text-xs text-slate-400">
        MEMUAT TERMINAL KASBIT...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0E14] text-slate-200 pb-16 md:pb-0">
      {/* Topbar */}
      <header className="sticky top-0 z-40 border-b border-[#1E222D] bg-[#0B0E14]/95 backdrop-blur">
        <div className="flex items-center justify-between px-4 py-3 md:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded bg-[#00C076] font-mono text-xs font-bold text-[#0B0E14]">
              KB
            </div>
            <span className="font-bold text-white">KasBit</span>
            <span className="hidden rounded border border-[#1E222D] bg-[#131722] px-2 py-0.5 font-mono text-[10px] text-slate-400 sm:inline">
              {userEmail}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#00C076] px-3.5 py-1.5 text-xs font-semibold text-[#0B0E14] hover:bg-[#00d684]"
            >
              <Plus className="h-4 w-4" /> Catat
            </button>
            <button
              onClick={handleLogout}
              title="Keluar"
              className="rounded-md border border-[#1E222D] bg-[#131722] p-1.5 text-slate-400 hover:text-[#FF4D4F]"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden min-h-[calc(100vh-53px)] w-56 shrink-0 border-r border-[#1E222D] bg-[#0B0E14] p-3 md:block">
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active ? 'bg-[#131722] text-[#00C076] border border-[#1E222D]' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Konten Utama */}
        <main className="flex-1 p-4 md:p-6 max-w-6xl">{children}</main>
      </div>

      {/* Mobile Bottom Nav (APK-Ready) */}
      <nav className="fixed right-0 bottom-0 left-0 z-40 grid grid-cols-3 border-t border-[#1E222D] bg-[#131722] md:hidden">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 py-2.5 text-[11px] ${
                active ? 'text-[#00C076]' : 'text-slate-400'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <QuickAddModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
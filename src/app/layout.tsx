import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'KasBit — Terminal Arus Kas Pribadi',
  description: 'Catat arus kas, multi-dompet, budget, dan target tabungan dengan presisi terminal saham.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="dark">
      <body className={`${inter.variable} ${mono.variable} font-sans bg-[#0B0E14] text-slate-200 antialiased`}>
        {children}
      </body>
    </html>
  );
}
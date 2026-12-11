import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import './globals.css';

const nunito = Nunito({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700', '800', '900'],
  variable: '--font-nunito',
});

export const metadata: Metadata = {
  title: 'Tiếng Anh Cho Bé – Tiếng Anh Lớp 1–5 theo SGK Global Success',
  description:
    'Tiếng Anh Cho Bé Lớp 1–5! Bám sát SGK Global Success, luyện nghe phát âm chuẩn, phản xạ từ vựng, thi thử Cambridge Starters · Movers · Flyers và báo cáo gửi Zalo.',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={nunito.variable}>
      <body className="font-sans antialiased text-slate-800 bg-sky-50 selection:bg-amber-200 selection:text-slate-900">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import '@/styles/themes.css';

export const metadata: Metadata = { title: 'Mimosa — Color Grading & NLE', description: 'Editor de vídeo cinematográfico local-first.' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang='pt-BR' data-theme='dark'><body className='bg-[var(--bg)] text-[var(--text)] antialiased'>{children}</body></html>;
}

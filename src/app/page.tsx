import Link from 'next/link';

export default function HomePage() {
  return (
    <main className='min-h-screen flex flex-col justify-center px-8 max-w-5xl mx-auto'>
      <p className='font-mono text-xs uppercase tracking-widest text-[var(--accent)] mb-3'>Local-First · WebGL2 · Zero Nuvem</p>
      <h1 className='text-5xl font-bold tracking-tight mb-4'>Cor de cinema, corte preciso, direto no navegador.</h1>
      <p className='text-neutral-400 max-w-xl mb-8'>Base modular Next.js 15 + TypeScript + Tailwind CSS v4 + Zustand + WebCodecs Worker.</p>
      <Link href='/editor' className='inline-flex items-center justify-center w-fit px-5 h-10 rounded bg-[var(--accent)] text-black font-bold text-sm'>Abrir Estúdio</Link>
    </main>
  );
}

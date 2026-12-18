import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center blueprint-grid">
      <p className="text-xs uppercase tracking-[0.35em] text-terracota mb-4">Error 404</p>
      <h1 className="text-5xl md:text-7xl font-light">
        Este plano <span className="font-serif italic">no existe.</span>
      </h1>
      <Link href="/" className="mt-10 text-xs uppercase tracking-[0.2em] border-b border-tinta pb-1 hover:text-terracota hover:border-terracota transition-colors">
        Volver al inicio
      </Link>
    </main>
  );
}

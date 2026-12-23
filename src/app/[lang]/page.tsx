import { notFound } from 'next/navigation';
import { isLang } from '@/app/i18n/config';
import Hero from '@/app/components/Hero';
import About from '@/app/components/About';
import Philosophy from '@/app/components/Philosophy';
import Services from '@/app/components/Services';
import Portfolio from '@/app/components/Portfolio';
import Process from '@/app/components/Process';
import Contact from '@/app/components/Contact';
import ScrollStage from '@/app/components/three/ScrollStage';

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <main className="min-h-screen">
      {/* Hero + Estudio + Filosofía comparten el modelo 3D, que gira con el scroll */}
      <ScrollStage>
        <div id="inicio">
          <Hero lang={lang} />
        </div>
        <About lang={lang} />
        <Philosophy lang={lang} />
      </ScrollStage>
      <Portfolio lang={lang} />
      <Services />
      <Process lang={lang} />
      <Contact />
    </main>
  );
}

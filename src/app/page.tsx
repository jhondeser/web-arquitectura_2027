import Hero from './components/Hero';
import About from './components/About';
import Philosophy from './components/Philosophy';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Contact from './components/Contact';
import ScrollStage from './components/three/ScrollStage';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero + Estudio + Filosofía comparten el modelo 3D, que gira con el scroll */}
      <ScrollStage>
        <div id="inicio">
          <Hero />
        </div>
        <About />
        <Philosophy />
      </ScrollStage>
      <Portfolio />
      <Services />
      <Process />
      <Contact />
    </main>
  );
}

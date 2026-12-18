import Reveal from './Reveal';

const principles = [
  { title: 'Luz', text: 'Orientamos cada estancia para que la luz natural haga la mayor parte del trabajo.' },
  { title: 'Material', text: 'Cal, piedra, madera y cerámica: materiales locales que mejoran con los años.' },
  { title: 'Clima', text: 'Sombra, inercia y ventilación cruzada antes que máquinas.' },
];

/** Tercer bloque del escenario 3D: el modelo vuelve a la derecha, el texto a la izquierda. */
export default function Philosophy() {
  return (
    <div className="min-h-[100svh] flex items-center px-4 py-24">
      <div className="w-full max-w-7xl mx-auto sm:px-2 lg:px-4">
        <div className="md:w-1/2 lg:w-[46%]">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.35em] text-terracota mb-8">02 — Filosofía</p>
            <blockquote className="text-3xl md:text-5xl font-light leading-snug">
              &ldquo;Un buen edificio no se impone al lugar:
              <span className="font-serif italic text-piedra"> lo hace visible.</span>&rdquo;
            </blockquote>
          </Reveal>

          <div className="mt-12 grid gap-px bg-cal/10 border border-cal/10">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 120} className="bg-tinta/60 backdrop-blur-md p-6 flex gap-6">
                <span className="text-xs text-terracota tracking-[0.3em] pt-1.5">0{i + 1}</span>
                <div>
                  <h3 className="text-xl font-light">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-cal/60">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import ProjectsClient from './ProjectsClient';

export const metadata: Metadata = {
  title: 'Proyectos',
  description: 'Viviendas, rehabilitaciones, interiorismo y espacios comerciales proyectados por el estudio.',
  alternates: { canonical: '/proyectos' },
};

export default function ProyectosPage() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-4">
      <ProjectsClient />
    </main>
  );
}

import Link from 'next/link';
import type { Project } from '@/app/types/project';
import { categoryLabels } from '@/app/data/Projects';
import ProjectVisual from './ProjectVisual';

interface Props {
  project: Project;
  aspect?: string;
  onOpen?: () => void;
}

export default function ProjectCard({ project, aspect = 'aspect-[4/3]', onOpen }: Props) {
  const body = (
    <>
      <div className={`relative ${aspect} overflow-hidden bg-cal-dark`}>
        <ProjectVisual
          project={project}
          className="absolute inset-0 transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-tinta/0 group-hover:bg-tinta/10 transition-colors duration-500" />
        <span className="absolute top-4 left-4 bg-cal/90 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-[0.2em]">
          {categoryLabels[project.category]}
        </span>
        <div className="absolute top-4 right-4 flex gap-2">
          {project.model && (
            <span className="bg-tinta text-cal px-3 py-1 text-[10px] uppercase tracking-[0.2em]">◆ 3D</span>
          )}
          {project.status !== 'Construido' && (
            <span className="bg-terracota text-cal px-3 py-1 text-[10px] uppercase tracking-[0.2em]">{project.status}</span>
          )}
        </div>
      </div>
      <div className="flex items-start justify-between gap-4 pt-4">
        <div>
          <h3 className="text-xl font-light group-hover:text-terracota transition-colors">{project.title}</h3>
          <p className="text-sm text-hormigon mt-1">{project.location}</p>
        </div>
        <p className="text-xs text-hormigon tracking-[0.15em] pt-1.5 shrink-0">
          {project.year} · {project.area} m²
        </p>
      </div>
    </>
  );

  if (onOpen) {
    return (
      <button type="button" onClick={onOpen} className="group block w-full text-left cursor-zoom-in">
        {body}
      </button>
    );
  }

  return (
    <Link href={`/proyectos/${project.slug}`} className="group block">
      {body}
    </Link>
  );
}

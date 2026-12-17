import { ProjectList } from '@/components/ProjectList';
import { SectionHeading } from '@/components/SectionHeading';
import { projects } from '@/lib/projects';

export function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading>Projects</SectionHeading>
      <ProjectList projects={projects} />
    </section>
  );
}

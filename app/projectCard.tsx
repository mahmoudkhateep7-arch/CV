import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

interface Project {
  title: string;
  tech: string[];
  desc: string;
  github: string;
  live: string;
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="p-5 border rounded-xl flex flex-col gap-1">
      <div className="flex justify-between items-start ">
        <h3 className="text-xl font-bold">{project.title}</h3>
        <div className="flex gap-3 text-xl">
          <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={project.live} target="_blank" rel="noreferrer" aria-label="Live Site"><FaExternalLinkAlt /></a>
        </div>
      </div>
      <p className="text-sm  ">{project.desc}</p>
      <div className="flex flex-wrap gap-6">
        {project.tech.map((t) => (
          <span key={t} className=" py-1 text-xs font-medium rounded bg-secondary text-secondary-foreground">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

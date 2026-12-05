"use client";

import { useState } from "react";
import type { ProjectWithMedia } from "@/shared/types/portfolio";
import { ProjectCard } from "./project-card";

interface ProjectsSectionProps {
  projects: ProjectWithMedia[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [visibleProjects, setVisibleProjects] = useState(2);

  return (
    <section
      id="page-projects"
      className="relative py-16 px-8 bg-[#08080e] overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#7c3aed]/20 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#7c3aed]/10 to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="font-mono text-[10px] text-[#555570] tracking-[0.3em] uppercase">
            ~/portfolio/projects
          </span>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-[#e8e8ed] mt-3">
            <span className="text-[#7c3aed]">$</span> Projetos
            <span className="text-[#555570]"> —n {projects.length}</span>
          </h2>
          <p className="font-mono text-xs text-[#555570] mt-3 max-w-lg mx-auto">
            # sistemas distribuídos, apis resilientes e arquiteturas escaláveis
          </p>
        </div>

        <div className="flex flex-col gap-5 max-w-5xl mx-auto">
          {projects.slice(0, visibleProjects).map((project, index) => (
            <div
              key={project.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProjectCard
                index={index}
                description={project.description}
                languages={project.languages}
                title={project.title}
                url={project.url}
                urlRepository={project.urlRepository}
                imageUrl={project.imageUrl}
              />
            </div>
          ))}
        </div>

        {visibleProjects < projects.length && (
          <div className="flex justify-center mt-10">
            <button
              type="button"
              onClick={() => setVisibleProjects((prev) => prev + 1)}
              className="font-mono text-xs px-6 py-3 bg-transparent border border-[#2a2a40] text-[#8888a0] hover:text-[#22c55e] hover:border-[#22c55e]/50 active:scale-[0.97] transition-all duration-200 tracking-[0.1em] uppercase"
            >
              <span className="text-[#555570]">$</span> ./load_next.sh
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

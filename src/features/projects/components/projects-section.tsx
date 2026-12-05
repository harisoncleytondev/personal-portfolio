"use client";

import { useState } from "react";
import type { ProjectWithMedia } from "@/shared/types/portfolio";
import { ProjectCard } from "./project-card";

interface ProjectsSectionProps {
  projects: ProjectWithMedia[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [visibleProjects, setVisibleProjects] = useState(3);

  return (
    <section
      id="page-projects"
      className="relative py-24 px-6 border-t border-[#1d1d2e] bg-[#08080e]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs text-[#a78bfa] mb-2">
            ~/portfolio/projects
          </p>
          <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#ececf2] tracking-tight">
            Projetos em destaque
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#9898b0] mt-3 leading-relaxed">
            Sistemas distribuídos, APIs resilientes e aplicações desenvolvidas
            com foco em performance e arquitetura limpa.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {projects.slice(0, visibleProjects).map((project, index) => (
            <ProjectCard
              key={project.id}
              index={index}
              description={project.description}
              languages={project.languages}
              title={project.title}
              url={project.url}
              urlRepository={project.urlRepository}
              imageUrl={project.imageUrl}
            />
          ))}
        </div>

        {visibleProjects < projects.length && (
          <div className="flex justify-center mt-10">
            <button
              type="button"
              onClick={() => setVisibleProjects((prev) => prev + 2)}
              className="font-mono text-xs px-6 py-3 rounded-md bg-[#0f0f1a] border border-[#2c2c42] text-[#ececf2] hover:border-[#7c3aed]/60 hover:bg-[#161625] active:scale-[0.98] transition-all"
            >
              <span className="text-[#7c3aed]">$</span> ./load_more.sh
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

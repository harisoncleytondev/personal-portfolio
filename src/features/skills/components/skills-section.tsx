"use client";

import Image from "next/image";
import type { SkillWithMedia } from "@/shared/types/portfolio";

interface SkillsSectionProps {
  technologies: SkillWithMedia[];
}

export function SkillsSection({ technologies }: SkillsSectionProps) {
  return (
    <section
      id="page-skills"
      className="relative py-24 px-6 border-t border-[#1d1d2e] bg-[#08080e]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs text-[#a78bfa] mb-2">
            ~/portfolio/tech-stack
          </p>
          <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#ececf2] tracking-tight">
            Tecnologias e ferramentas
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#9898b0] mt-3 leading-relaxed">
            Stack utilizada no dia a dia para arquitetar APIs, bancos de dados e
            serviços escaláveis.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {technologies.map((tech) => {
            const src = tech.imageUrl || `data:image/png;base64,${tech.image}`;
            const isDataUri = src.startsWith("data:");

            return (
              <div
                key={tech.id}
                className="group rounded-lg bg-[#0f0f1a] border border-[#1d1d2e] p-6 hover:border-[#7c3aed]/50 transition-colors"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-11 h-11 rounded-md bg-[#161625] border border-[#2c2c42] flex items-center justify-center shrink-0">
                    <Image
                      src={src}
                      alt={tech.name}
                      width={26}
                      height={26}
                      unoptimized={isDataUri}
                      className="w-6 h-6 object-contain"
                      draggable={false}
                    />
                  </div>
                  <h3 className="font-mono text-base font-semibold text-[#ececf2] truncate">
                    {tech.name}
                  </h3>
                </div>
                <p className="font-sans text-sm text-[#9898b0] leading-relaxed line-clamp-3">
                  {tech.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { usePortfolioData } from "@/features/portfolio/hooks/use-portfolio-data";
import type { PortfolioData } from "@/shared/types/portfolio";
import { CertificatesSection } from "@/features/certificates/components/certificates-section";
import { FooterSection } from "./footer-section";
import { HeroSection } from "./hero-section";
import { MaintenanceView } from "./maintenance-view";
import { Navbar } from "./navbar";
import { ProjectsSection } from "@/features/projects/components/projects-section";
import { SkillsSection } from "@/features/skills/components/skills-section";

interface PortfolioClientProps {
  initialData?: PortfolioData;
}

export function PortfolioClient({ initialData }: PortfolioClientProps) {
  const { data, isLoading } = usePortfolioData(initialData);

  if (isLoading || !data || !data.settings) {
    return (
      <div className="w-full min-h-screen bg-[#08080e] text-[#e8e8ed] transition-colors duration-300 flex flex-col">
        <div className="h-16 w-full bg-[#0f0f1a] border-b border-[#1a1a28] flex items-center px-6">
          <span className="font-mono text-xs text-[#555570]">
            <span className="text-[#22c55e]">●</span> carregando...
          </span>
        </div>
        <HeroSection />
        <div className="flex justify-center items-center py-20">
          <div className="font-mono text-xs text-[#555570]">
            <span className="animate-cursor-blink text-[#22c55e]">_</span>{" "}
            inicializando módulos...
          </div>
        </div>
      </div>
    );
  }

  const { skills, projects, certificates, settings } = data;

  if (settings.maintenance) {
    return <MaintenanceView />;
  }

  return (
    <div className="w-full min-h-screen bg-[#08080e] text-[#e8e8ed] transition-colors duration-300">
      <Navbar
        github={settings.github}
        instagram={settings.instagram}
        linkedin={settings.linkedin}
      />

      <main>
        <HeroSection />

        <SkillsSection technologies={skills} />

        <ProjectsSection projects={projects} />

        <CertificatesSection certificates={certificates} />
      </main>

      <FooterSection
        email={settings.email}
        github={settings.github}
        instagram={settings.instagram}
        linkedin={settings.linkedin}
        phone={settings.phone}
      />
    </div>
  );
}

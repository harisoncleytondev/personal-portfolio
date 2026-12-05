"use client";

import { useQueryClient } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import {
  FaCertificate,
  FaCode,
  FaCog,
  FaProjectDiagram,
  FaSignOutAlt,
} from "react-icons/fa";
import { toast } from "sonner";
import { useLogout } from "@/features/auth/hooks/use-login";
import {
  PORTFOLIO_QUERY_KEY,
  usePortfolioData,
} from "@/features/portfolio/hooks/use-portfolio-data";
import { SettingsTab } from "@/features/settings/components/settings-tab";
import { SidebarButton, type DashboardTabId } from "./sidebar-button";

const ProjectsTab = dynamic(
  () => import("@/features/projects/components/projects-tab").then((mod) => mod.ProjectsTab),
  { ssr: false }
);

const SkillsTab = dynamic(
  () => import("@/features/skills/components/skills-tab").then((mod) => mod.SkillsTab),
  { ssr: false }
);

const CertificatesTab = dynamic(
  () => import("@/features/certificates/components/certificates-tab").then((mod) => mod.CertificatesTab),
  { ssr: false }
);

export function DashboardShell() {
  const [activeTab, setActiveTab] = useState<DashboardTabId>("settings");
  const { data } = usePortfolioData();
  const { mutate: logout } = useLogout();
  const router = useRouter();
  const queryClient = useQueryClient();

  const invalidatePortfolio = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: PORTFOLIO_QUERY_KEY });
  }, [queryClient]);

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => router.push("/login"),
      onError: () => toast.error("Erro ao sair."),
    });
  };

  return (
    <div className="min-h-screen bg-[#08080e] text-[#e8e8ed] flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-[#0a0a12] border-b md:border-b-0 md:border-r border-[#1a1a28] flex flex-col justify-between">
        <div>
          <div className="p-6 border-b border-[#1a1a28]">
            <p className="font-mono text-xs text-[#555570] uppercase tracking-[0.2em]">
              ~/admin
            </p>
            <h1 className="font-mono text-lg font-bold text-[#e8e8ed] mt-1">
              <span className="text-[#7c3aed]">$</span> Dashboard
            </h1>
          </div>

          <nav className="py-2">
            <SidebarButton
              id="settings"
              activeTab={activeTab}
              icon={FaCog}
              label="Configurações"
              onSelect={setActiveTab}
            />
            <SidebarButton
              id="projects"
              activeTab={activeTab}
              icon={FaProjectDiagram}
              label="Projetos"
              onSelect={setActiveTab}
            />
            <SidebarButton
              id="skills"
              activeTab={activeTab}
              icon={FaCode}
              label="Habilidades"
              onSelect={setActiveTab}
            />
            <SidebarButton
              id="certificates"
              activeTab={activeTab}
              icon={FaCertificate}
              label="Certificados"
              onSelect={setActiveTab}
            />
          </nav>
        </div>

        <div className="p-4 border-t border-[#1a1a28]">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-3 border border-[#2a2a40] text-[#8888a0] hover:text-red-400 hover:border-red-400/50 font-mono text-xs uppercase tracking-[0.1em] transition-colors"
          >
            <FaSignOutAlt /> Sair
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-10 max-w-5xl w-full">
        {activeTab === "settings" && (
          <SettingsTab
            settings={data?.settings ?? null}
            onUpdated={invalidatePortfolio}
          />
        )}
        {activeTab === "projects" && (
          <ProjectsTab
            projects={data?.projects ?? []}
            onUpdated={invalidatePortfolio}
          />
        )}
        {activeTab === "skills" && (
          <SkillsTab
            skills={data?.skills ?? []}
            onUpdated={invalidatePortfolio}
          />
        )}
        {activeTab === "certificates" && (
          <CertificatesTab
            certificates={data?.certificates ?? []}
            onUpdated={invalidatePortfolio}
          />
        )}
      </main>
    </div>
  );
}

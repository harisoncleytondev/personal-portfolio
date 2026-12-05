"use client";

import type { IconType } from "react-icons";

export type DashboardTabId = "settings" | "projects" | "skills" | "certificates";

interface SidebarButtonProps {
  id: DashboardTabId;
  activeTab: DashboardTabId;
  icon: IconType;
  label: string;
  onSelect: (id: DashboardTabId) => void;
}

export function SidebarButton({
  id,
  activeTab,
  icon: Icon,
  label,
  onSelect,
}: SidebarButtonProps) {
  const isActive = activeTab === id;

  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors font-mono text-xs ${
        isActive
          ? "bg-[#7c3aed]/15 text-[#ececf2] border border-[#7c3aed]/35"
          : "text-[#9898b0] hover:text-[#ececf2] hover:bg-[#161625] border border-transparent"
      }`}
    >
      <Icon className={`text-sm ${isActive ? "text-[#7c3aed]" : ""}`} />
      <span>{label}</span>
    </button>
  );
}

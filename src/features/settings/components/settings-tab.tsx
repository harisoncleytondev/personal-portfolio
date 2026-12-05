"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  FaEnvelope,
  FaFileAlt,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaPhone,
  FaSave,
} from "react-icons/fa";
import { toast } from "sonner";
import { saveSettings, toggleMaintenance } from "@/features/settings/actions/settings.actions";
import type { SettingsWithMedia } from "@/shared/types/portfolio";
import {
  DASHBOARD_FILE_INPUT_CLASS,
  DASHBOARD_INPUT_CLASS,
  fileToBase64,
} from "@/features/dashboard/utils/file.utils";

interface SettingsFormValues {
  email: string;
  phone: string;
  instagram: string;
  linkedin: string;
  github: string;
  cv?: FileList;
}

interface SettingsTabProps {
  settings: SettingsWithMedia | null;
  onUpdated: () => void;
}

export function SettingsTab({ settings, onUpdated }: SettingsTabProps) {
  const form = useForm<SettingsFormValues>({
    defaultValues: {
      email: "harisoncleytondev@outlook.com",
      phone: "xxxx-xxxx",
      instagram: "username",
      linkedin: "username",
      github: "username",
    },
  });

  useEffect(() => {
    if (settings) {
      form.reset({
        email: settings.email,
        phone: settings.phone,
        instagram: settings.instagram,
        linkedin: settings.linkedin,
        github: settings.github,
      });
    }
  }, [settings, form]);

  const handleToggleMaintenance = async () => {
    const newValue = !settings?.maintenance;
    const toastId = toast.loading(
      newValue ? "Ativando modo manutenção..." : "Desativando modo manutenção..."
    );
    const result = await toggleMaintenance(newValue);
    if (result.success) {
      onUpdated();
      toast.success(
        newValue ? "Modo manutenção ativado." : "Modo manutenção desativado.",
        { id: toastId }
      );
    } else {
      toast.error(result.error || "Erro ao alterar modo manutenção.", {
        id: toastId,
      });
    }
  };

  const handleSaveSettings = async (values: SettingsFormValues) => {
    const toastId = toast.loading("Salvando configurações...");
    try {
      const file = values.cv?.[0];
      const payload: Record<string, unknown> = {
        email: values.email,
        phone: values.phone,
        instagram: values.instagram,
        linkedin: values.linkedin,
        github: values.github,
      };

      if (file) {
        payload.cv = await fileToBase64(file);
      }

      const result = await saveSettings(payload);
      if (result.success) {
        onUpdated();
        toast.success("Configurações salvas com sucesso!", { id: toastId });
      } else {
        toast.error(result.error || "Erro ao salvar configurações.", {
          id: toastId,
        });
      }
    } catch {
      toast.error("Erro ao processar o arquivo.", { id: toastId });
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#0f0f1a] border border-[#1e1e30] p-6 flex items-center justify-between gap-4">
        <div>
          <h3 className="font-mono text-sm font-bold text-[#e8e8ed]">
            Modo Manutenção
          </h3>
          <p className="font-mono text-xs text-[#8888a0] mt-1">
            {settings?.maintenance
              ? "O portfólio público está temporariamente em manutenção."
              : "O portfólio público está online e visível."}
          </p>
        </div>
        <button
          type="button"
          onClick={handleToggleMaintenance}
          className={`font-mono text-xs px-4 py-2.5 uppercase tracking-[0.1em] border transition-all ${
            settings?.maintenance
              ? "bg-[#f59e0b]/20 text-[#f59e0b] border-[#f59e0b]/40 hover:bg-[#f59e0b]/30"
              : "bg-[#22c55e]/20 text-[#22c55e] border-[#22c55e]/40 hover:bg-[#22c55e]/30"
          }`}
        >
          {settings?.maintenance ? "Desativar" : "Ativar"}
        </button>
      </div>

      <form
        onSubmit={form.handleSubmit(handleSaveSettings)}
        className="bg-[#0f0f1a] border border-[#1e1e30] p-6 space-y-5"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="font-mono text-[10px] text-[#555570] uppercase tracking-[0.15em] flex items-center gap-2 mb-2">
              <FaEnvelope /> Email
            </label>
            <input
              type="email"
              {...form.register("email", { required: true })}
              className={DASHBOARD_INPUT_CLASS}
            />
          </div>

          <div>
            <label className="font-mono text-[10px] text-[#555570] uppercase tracking-[0.15em] flex items-center gap-2 mb-2">
              <FaPhone /> Telefone
            </label>
            <input
              type="text"
              {...form.register("phone")}
              className={DASHBOARD_INPUT_CLASS}
            />
          </div>

          <div>
            <label className="font-mono text-[10px] text-[#555570] uppercase tracking-[0.15em] flex items-center gap-2 mb-2">
              <FaGithub /> GitHub
            </label>
            <input
              type="text"
              {...form.register("github")}
              className={DASHBOARD_INPUT_CLASS}
            />
          </div>

          <div>
            <label className="font-mono text-[10px] text-[#555570] uppercase tracking-[0.15em] flex items-center gap-2 mb-2">
              <FaLinkedin /> LinkedIn
            </label>
            <input
              type="text"
              {...form.register("linkedin")}
              className={DASHBOARD_INPUT_CLASS}
            />
          </div>

          <div>
            <label className="font-mono text-[10px] text-[#555570] uppercase tracking-[0.15em] flex items-center gap-2 mb-2">
              <FaInstagram /> Instagram
            </label>
            <input
              type="text"
              {...form.register("instagram")}
              className={DASHBOARD_INPUT_CLASS}
            />
          </div>

          <div>
            <label className="font-mono text-[10px] text-[#555570] uppercase tracking-[0.15em] flex items-center gap-2 mb-2">
              <FaFileAlt /> Currículo (PDF)
            </label>
            <input
              type="file"
              accept="application/pdf"
              {...form.register("cv")}
              className={DASHBOARD_FILE_INPUT_CLASS}
            />
          </div>
        </div>

        <button
          type="submit"
          className="font-mono text-xs px-5 py-3 bg-[#7c3aed] text-[#e8e8ed] hover:bg-[#6d28d9] transition-all uppercase tracking-[0.15em] flex items-center gap-2"
        >
          <FaSave /> Salvar Configurações
        </button>
      </form>
    </div>
  );
}

"use client";

import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  FaEnvelope,
  FaFileAlt,
  FaGithub,
  FaGlobe,
  FaImage,
  FaInstagram,
  FaLinkedin,
  FaPhone,
  FaSave,
  FaSearch,
  FaTags,
} from "react-icons/fa";
import { toast } from "sonner";
import { saveSettings, toggleMaintenance } from "@/features/settings/actions/settings.actions";
import {
  DASHBOARD_FILE_INPUT_CLASS,
  DASHBOARD_INPUT_CLASS,
  fileToBase64,
} from "@/features/dashboard/utils/file.utils";
import type { SettingsWithMedia } from "@/shared/types/portfolio";

interface SettingsFormValues {
  email: string;
  phone: string;
  instagram: string;
  linkedin: string;
  github: string;
  cv?: FileList;
  siteTitle: string;
  siteDescription: string;
  siteUrl: string;
  keywords: string;
  authorName: string;
  ogTitle: string;
  ogDescription: string;
  ogImage?: FileList;
  twitterHandle: string;
  robotsIndex: boolean;
  robotsFollow: boolean;
  googleVerification: string;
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
      siteTitle: "Harison | Desenvolvedor",
      siteDescription:
        "Harison é um desenvolvedor focado em criar soluções modernas, eficientes e bem estruturadas.",
      siteUrl: "https://harisoncleyton.tech",
      keywords: "",
      authorName: "Harison Cleyton",
      ogTitle: "Harison | Desenvolvedor",
      ogDescription:
        "Portfólio profissional de Harison. Projetos, experiências e contato.",
      twitterHandle: "",
      robotsIndex: true,
      robotsFollow: true,
      googleVerification: "",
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
        siteTitle: settings.siteTitle,
        siteDescription: settings.siteDescription,
        siteUrl: settings.siteUrl,
        keywords: settings.keywords.join(", "),
        authorName: settings.authorName,
        ogTitle: settings.ogTitle,
        ogDescription: settings.ogDescription,
        twitterHandle: settings.twitterHandle,
        robotsIndex: settings.robotsIndex,
        robotsFollow: settings.robotsFollow,
        googleVerification: settings.googleVerification,
      });
    }
  }, [settings, form]);

  const previewTitle = useWatch({ control: form.control, name: "siteTitle" });
  const previewDescription = useWatch({
    control: form.control,
    name: "siteDescription",
  });
  const previewUrl = useWatch({ control: form.control, name: "siteUrl" });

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
    const toastId = toast.loading("Salvando configurações e SEO...");
    try {
      const cvFile = values.cv?.[0];
      const ogFile = values.ogImage?.[0];
      const keywordsList = values.keywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean);

      const payload: Record<string, unknown> = {
        email: values.email,
        phone: values.phone,
        instagram: values.instagram,
        linkedin: values.linkedin,
        github: values.github,
        siteTitle: values.siteTitle,
        siteDescription: values.siteDescription,
        siteUrl: values.siteUrl,
        keywords: keywordsList,
        authorName: values.authorName,
        ogTitle: values.ogTitle,
        ogDescription: values.ogDescription,
        twitterHandle: values.twitterHandle,
        robotsIndex: Boolean(values.robotsIndex),
        robotsFollow: Boolean(values.robotsFollow),
        googleVerification: values.googleVerification,
      };

      if (cvFile) {
        payload.cv = await fileToBase64(cvFile);
      }
      if (ogFile) {
        payload.ogImage = await fileToBase64(ogFile);
      }

      const result = await saveSettings(payload);
      if (result.success) {
        onUpdated();
        toast.success("Configurações e SEO salvos com sucesso!", {
          id: toastId,
        });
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
      <div className="bg-[#0f0f1a] border border-[#1d1d2e] rounded-lg p-6 flex items-center justify-between gap-4">
        <div>
          <h3 className="font-mono text-sm font-bold text-[#ececf2]">
            Modo Manutenção
          </h3>
          <p className="font-sans text-xs text-[#9898b0] mt-1">
            {settings?.maintenance
              ? "O portfólio público está temporariamente em manutenção."
              : "O portfólio público está online e visível."}
          </p>
        </div>
        <button
          type="button"
          onClick={handleToggleMaintenance}
          className={`font-mono text-xs px-4 py-2.5 rounded-md border transition-all ${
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
        className="space-y-6"
      >
        <div className="bg-[#0f0f1a] border border-[#1d1d2e] rounded-lg p-6 space-y-5">
          <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[#7c3aed]">
            Contato & Redes
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="font-mono text-[11px] text-[#9898b0] flex items-center gap-2 mb-2">
                <FaEnvelope /> Email
              </label>
              <input
                type="email"
                {...form.register("email", { required: true })}
                className={DASHBOARD_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="font-mono text-[11px] text-[#9898b0] flex items-center gap-2 mb-2">
                <FaPhone /> Telefone
              </label>
              <input
                type="text"
                {...form.register("phone")}
                className={DASHBOARD_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="font-mono text-[11px] text-[#9898b0] flex items-center gap-2 mb-2">
                <FaGithub /> GitHub
              </label>
              <input
                type="text"
                {...form.register("github")}
                className={DASHBOARD_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="font-mono text-[11px] text-[#9898b0] flex items-center gap-2 mb-2">
                <FaLinkedin /> LinkedIn
              </label>
              <input
                type="text"
                {...form.register("linkedin")}
                className={DASHBOARD_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="font-mono text-[11px] text-[#9898b0] flex items-center gap-2 mb-2">
                <FaInstagram /> Instagram
              </label>
              <input
                type="text"
                {...form.register("instagram")}
                className={DASHBOARD_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="font-mono text-[11px] text-[#9898b0] flex items-center gap-2 mb-2">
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
        </div>

        <div className="bg-[#0f0f1a] border border-[#1d1d2e] rounded-lg p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[#7c3aed]">
                SEO & Metadados
              </h3>
              <p className="font-sans text-xs text-[#9898b0] mt-1">
                Configura meta tags, Open Graph, robots.txt, sitemap.xml e JSON-LD.
              </p>
            </div>
          </div>

          <div className="rounded-md bg-[#08080e] border border-[#1d1d2e] p-4 space-y-1">
            <span className="font-mono text-[10px] text-[#5c5c76] flex items-center gap-1.5 mb-2">
              <FaSearch /> Pré-visualização no Google
            </span>
            <p className="font-sans text-xs text-[#22c55e] truncate">
              {previewUrl || "https://harisoncleyton.tech"}
            </p>
            <p className="font-sans text-base font-medium text-[#8ab4f8] truncate">
              {previewTitle || "Harison | Desenvolvedor"}
            </p>
            <p className="font-sans text-xs text-[#9898b0] line-clamp-2">
              {previewDescription || "Descrição do portfólio."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="font-mono text-[11px] text-[#9898b0] block mb-2">
                Título do Site
              </label>
              <input
                type="text"
                {...form.register("siteTitle", { required: true })}
                className={DASHBOARD_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="font-mono text-[11px] text-[#9898b0] flex items-center gap-2 mb-2">
                <FaGlobe /> URL Canônica
              </label>
              <input
                type="url"
                {...form.register("siteUrl", { required: true })}
                className={DASHBOARD_INPUT_CLASS}
              />
            </div>

            <div className="md:col-span-2">
              <label className="font-mono text-[11px] text-[#9898b0] block mb-2">
                Descrição (Meta Description)
              </label>
              <textarea
                rows={2}
                {...form.register("siteDescription")}
                className={DASHBOARD_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="font-mono text-[11px] text-[#9898b0] block mb-2">
                Nome do Autor
              </label>
              <input
                type="text"
                {...form.register("authorName")}
                className={DASHBOARD_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="font-mono text-[11px] text-[#9898b0] flex items-center gap-2 mb-2">
                <FaTags /> Palavras-chave (separadas por vírgula)
              </label>
              <input
                type="text"
                placeholder="backend, nodejs, typescript, postgresql"
                {...form.register("keywords")}
                className={DASHBOARD_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="font-mono text-[11px] text-[#9898b0] block mb-2">
                Título Open Graph (Redes Sociais)
              </label>
              <input
                type="text"
                {...form.register("ogTitle")}
                className={DASHBOARD_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="font-mono text-[11px] text-[#9898b0] block mb-2">
                Twitter / X Handle
              </label>
              <input
                type="text"
                placeholder="@harisoncleyton"
                {...form.register("twitterHandle")}
                className={DASHBOARD_INPUT_CLASS}
              />
            </div>

            <div className="md:col-span-2">
              <label className="font-mono text-[11px] text-[#9898b0] block mb-2">
                Descrição Open Graph
              </label>
              <textarea
                rows={2}
                {...form.register("ogDescription")}
                className={DASHBOARD_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="font-mono text-[11px] text-[#9898b0] flex items-center gap-2 mb-2">
                <FaImage /> Imagem Open Graph (1200x630)
              </label>
              <input
                type="file"
                accept="image/*"
                {...form.register("ogImage")}
                className={DASHBOARD_FILE_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="font-mono text-[11px] text-[#9898b0] block mb-2">
                Google Search Console Verification
              </label>
              <input
                type="text"
                placeholder="Código de verificação do Google"
                {...form.register("googleVerification")}
                className={DASHBOARD_INPUT_CLASS}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-2">
            <label className="flex items-center gap-2.5 font-mono text-xs text-[#9898b0] cursor-pointer">
              <input type="checkbox" {...form.register("robotsIndex")} />
              Permitir indexação (index)
            </label>
            <label className="flex items-center gap-2.5 font-mono text-xs text-[#9898b0] cursor-pointer">
              <input type="checkbox" {...form.register("robotsFollow")} />
              Seguir links (follow)
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="font-mono text-xs px-6 py-3 rounded-md bg-[#7c3aed] text-[#ececf2] hover:bg-[#6d28d9] transition-all inline-flex items-center gap-2"
        >
          <FaSave /> Salvar Configurações
        </button>
      </form>
    </div>
  );
}

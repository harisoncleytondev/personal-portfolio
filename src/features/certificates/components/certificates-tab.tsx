"use client";

import type { Certificates } from "@prisma/client";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { FaGripVertical, FaPen, FaPlus, FaTimes, FaTrash } from "react-icons/fa";
import { toast } from "sonner";
import {
  createCertificate,
  deleteCertificate,
  updateCertificate,
} from "@/features/certificates/actions/certificates.actions";
import { reorderItems } from "@/features/dashboard/actions/reorder.actions";
import { DASHBOARD_INPUT_CLASS } from "@/features/dashboard/utils/file.utils";

interface CertificateFormValues {
  order: number;
  title: string;
  institution: string;
  description: string;
  issuedAt: string;
  languages: string;
  credentialUrl?: string;
  completed: boolean;
}

interface CertificatesTabProps {
  certificates: Certificates[];
  onUpdated: () => void;
}

export function CertificatesTab({ certificates, onUpdated }: CertificatesTabProps) {
  const [orderedCertificates, setOrderedCertificates] =
    useState<Certificates[]>(certificates);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Certificates | null>(null);
  const dragIndexRef = useRef<number | null>(null);

  const form = useForm<CertificateFormValues>();

  useEffect(() => {
    setOrderedCertificates(certificates);
  }, [certificates]);

  const openCreateModal = () => {
    setEditing(null);
    form.reset({
      order: orderedCertificates.length,
      title: "",
      institution: "",
      description: "",
      issuedAt: new Date().toISOString().split("T")[0],
      languages: "",
      credentialUrl: "",
      completed: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (cert: Certificates) => {
    setEditing(cert);
    form.reset({
      order: cert.order,
      title: cert.title,
      institution: cert.institution || "",
      description: cert.description || "",
      issuedAt: new Date(cert.issuedAt).toISOString().split("T")[0],
      languages: cert.languages.join(", "),
      credentialUrl: cert.credentialUrl || "",
      completed: cert.completed,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (values: CertificateFormValues) => {
    setIsModalOpen(false);
    const toastId = toast.loading(
      editing ? "Atualizando certificado..." : "Criando certificado..."
    );

    const languages = values.languages
      ? values.languages
          .split(",")
          .map((lang) => lang.trim())
          .filter(Boolean)
      : [];

    const payload: Record<string, unknown> = {
      order: Number(values.order) || 0,
      title: values.title,
      institution: values.institution || null,
      description: values.description || null,
      issuedAt: new Date(values.issuedAt),
      completed: Boolean(values.completed),
      languages,
      credentialUrl: values.credentialUrl || null,
    };

    const result = editing
      ? await updateCertificate(editing.id, payload)
      : await createCertificate(payload);

    if (result.success) {
      onUpdated();
      form.reset();
      setEditing(null);
      toast.success(
        editing
          ? "Certificado atualizado com sucesso!"
          : "Certificado criado com sucesso!",
        { id: toastId }
      );
    } else {
      toast.error(result.error || "Erro ao salvar certificado.", { id: toastId });
    }
  };

  const handleDelete = async (id: string) => {
    const toastId = toast.loading("Deletando certificado...");
    const result = await deleteCertificate(id);
    if (result.success) {
      onUpdated();
      toast.success("Certificado deletado com sucesso!", { id: toastId });
    } else {
      toast.error(result.error || "Erro ao deletar certificado.", { id: toastId });
    }
  };

  const handleDrop = async (targetIndex: number) => {
    const fromIndex = dragIndexRef.current;
    dragIndexRef.current = null;
    if (fromIndex === null || fromIndex === targetIndex) return;

    const updated = [...orderedCertificates];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(targetIndex, 0, moved);
    setOrderedCertificates(updated);

    const payload = updated.map((item, idx) => ({ id: item.id, order: idx }));
    const result = await reorderItems(payload, "certificate");
    if (result.success) {
      onUpdated();
      toast.success("Ordem atualizada!");
    } else {
      toast.error("Erro ao reordenar certificados.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="font-mono text-lg font-bold text-[#e8e8ed]">
          Certificados ({orderedCertificates.length})
        </h2>
        <button
          type="button"
          onClick={openCreateModal}
          className="font-mono text-xs px-4 py-2.5 bg-[#7c3aed] text-[#e8e8ed] hover:bg-[#6d28d9] transition-all uppercase tracking-[0.1em] flex items-center gap-2"
        >
          <FaPlus /> Novo Certificado
        </button>
      </div>

      <div className="space-y-3">
        {orderedCertificates.map((cert, index) => (
          <div
            key={cert.id}
            draggable
            onDragStart={() => {
              dragIndexRef.current = index;
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(index)}
            className="bg-[#0f0f1a] border border-[#1e1e30] p-4 flex items-center justify-between gap-4 hover:border-[#7c3aed]/40 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <FaGripVertical className="text-[#555570] cursor-grab shrink-0" />
              <div className="min-w-0">
                <h3 className="font-mono text-sm font-bold text-[#e8e8ed] truncate">
                  {cert.title}
                </h3>
                <p className="font-mono text-xs text-[#8888a0] truncate">
                  {cert.institution || "Sem instituição"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Editar certificado"
                onClick={() => openEditModal(cert)}
                className="p-2 border border-[#2a2a40] text-[#8888a0] hover:text-[#e8e8ed] hover:border-[#7c3aed]/50 transition-colors"
              >
                <FaPen className="text-xs" />
              </button>
              <button
                type="button"
                aria-label="Deletar certificado"
                onClick={() => handleDelete(cert.id)}
                className="p-2 border border-[#2a2a40] text-[#8888a0] hover:text-red-400 hover:border-red-400/50 transition-colors"
              >
                <FaTrash className="text-xs" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-[#08080e] border border-[#2a2a40] w-full max-w-lg p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-sm font-bold text-[#e8e8ed] uppercase">
                {editing ? "Editar Certificado" : "Novo Certificado"}
              </h3>
              <button
                type="button"
                aria-label="Fechar modal"
                onClick={() => setIsModalOpen(false)}
                className="text-[#555570] hover:text-[#e8e8ed]"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
              <input
                type="text"
                placeholder="Título"
                {...form.register("title", { required: true })}
                className={DASHBOARD_INPUT_CLASS}
              />
              <input
                type="text"
                placeholder="Instituição"
                {...form.register("institution")}
                className={DASHBOARD_INPUT_CLASS}
              />
              <textarea
                rows={3}
                placeholder="Descrição"
                {...form.register("description")}
                className={DASHBOARD_INPUT_CLASS}
              />
              <input
                type="date"
                {...form.register("issuedAt", { required: true })}
                className={DASHBOARD_INPUT_CLASS}
              />
              <input
                type="text"
                placeholder="Tecnologias (separadas por vírgula)"
                {...form.register("languages")}
                className={DASHBOARD_INPUT_CLASS}
              />
              <input
                type="url"
                placeholder="URL da credencial"
                {...form.register("credentialUrl")}
                className={DASHBOARD_INPUT_CLASS}
              />
              <label className="flex items-center gap-2 font-mono text-xs text-[#8888a0]">
                <input type="checkbox" {...form.register("completed")} />
                Concluído
              </label>
              <button
                type="submit"
                className="w-full font-mono text-xs py-3 bg-[#7c3aed] text-[#e8e8ed] hover:bg-[#6d28d9] uppercase tracking-[0.15em]"
              >
                {editing ? "Salvar Alterações" : "Criar Certificado"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

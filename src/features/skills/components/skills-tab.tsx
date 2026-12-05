"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { FaGripVertical, FaPen, FaPlus, FaTimes, FaTrash } from "react-icons/fa";
import { toast } from "sonner";
import { reorderItems } from "@/features/dashboard/actions/reorder.actions";
import { createSkill, deleteSkill, updateSkill } from "@/features/skills/actions/skills.actions";
import type { SkillWithMedia } from "@/shared/types/portfolio";
import {
  DASHBOARD_FILE_INPUT_CLASS,
  DASHBOARD_INPUT_CLASS,
  fileToBase64,
} from "@/features/dashboard/utils/file.utils";

interface SkillFormValues {
  name: string;
  description: string;
  image: FileList;
}

interface SkillsTabProps {
  skills: SkillWithMedia[];
  onUpdated: () => void;
}

export function SkillsTab({ skills, onUpdated }: SkillsTabProps) {
  const [orderedSkills, setOrderedSkills] = useState<SkillWithMedia[]>(skills);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<SkillWithMedia | null>(null);
  const dragIndexRef = useRef<number | null>(null);

  const form = useForm<SkillFormValues>();

  useEffect(() => {
    setOrderedSkills(skills);
  }, [skills]);

  const openCreateModal = () => {
    setEditing(null);
    form.reset({ name: "", description: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (skill: SkillWithMedia) => {
    setEditing(skill);
    form.reset({ name: skill.name, description: skill.description });
    setIsModalOpen(true);
  };

  const handleSubmit = async (values: SkillFormValues) => {
    const file = values.image?.[0];
    if (!editing && !file) {
      toast.error("Selecione uma imagem para a habilidade.");
      return;
    }

    setIsModalOpen(false);
    const toastId = toast.loading(
      editing ? "Atualizando habilidade..." : "Criando habilidade..."
    );

    try {
      const image = file ? await fileToBase64(file) : undefined;
      const result = editing
        ? await updateSkill(editing.id, {
            name: values.name,
            description: values.description,
            ...(image ? { image } : {}),
          })
        : await createSkill({
            name: values.name,
            description: values.description,
            image: image || "",
          });

      if (result.success) {
        onUpdated();
        form.reset();
        setEditing(null);
        toast.success(
          editing ? "Habilidade atualizada com sucesso!" : "Habilidade criada com sucesso!",
          { id: toastId }
        );
      } else {
        toast.error(result.error || "Erro ao salvar habilidade.", { id: toastId });
      }
    } catch {
      toast.error("Erro ao processar habilidade.", { id: toastId });
    }
  };

  const handleDelete = async (id: string) => {
    const toastId = toast.loading("Deletando habilidade...");
    const result = await deleteSkill(id);
    if (result.success) {
      onUpdated();
      toast.success("Habilidade deletada com sucesso!", { id: toastId });
    } else {
      toast.error(result.error || "Erro ao deletar habilidade.", { id: toastId });
    }
  };

  const handleDrop = async (targetIndex: number) => {
    const fromIndex = dragIndexRef.current;
    dragIndexRef.current = null;
    if (fromIndex === null || fromIndex === targetIndex) return;

    const updated = [...orderedSkills];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(targetIndex, 0, moved);
    setOrderedSkills(updated);

    const payload = updated.map((item, idx) => ({ id: item.id, order: idx }));
    const result = await reorderItems(payload, "skill");
    if (result.success) {
      onUpdated();
      toast.success("Ordem atualizada!");
    } else {
      toast.error("Erro ao reordenar habilidades.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="font-mono text-lg font-bold text-[#e8e8ed]">
          Habilidades ({orderedSkills.length})
        </h2>
        <button
          type="button"
          onClick={openCreateModal}
          className="font-mono text-xs px-4 py-2.5 bg-[#7c3aed] text-[#e8e8ed] hover:bg-[#6d28d9] transition-all uppercase tracking-[0.1em] flex items-center gap-2"
        >
          <FaPlus /> Nova Habilidade
        </button>
      </div>

      <div className="space-y-3">
        {orderedSkills.map((skill, index) => (
          <div
            key={skill.id}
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
                  {skill.name}
                </h3>
                <p className="font-mono text-xs text-[#8888a0] truncate">
                  {skill.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Editar habilidade"
                onClick={() => openEditModal(skill)}
                className="p-2 border border-[#2a2a40] text-[#8888a0] hover:text-[#e8e8ed] hover:border-[#7c3aed]/50 transition-colors"
              >
                <FaPen className="text-xs" />
              </button>
              <button
                type="button"
                aria-label="Deletar habilidade"
                onClick={() => handleDelete(skill.id)}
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
                {editing ? "Editar Habilidade" : "Nova Habilidade"}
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
                placeholder="Nome"
                {...form.register("name", { required: true })}
                className={DASHBOARD_INPUT_CLASS}
              />
              <textarea
                rows={3}
                placeholder="Descrição"
                {...form.register("description", { required: true })}
                className={DASHBOARD_INPUT_CLASS}
              />
              <input
                type="file"
                accept="image/*"
                {...form.register("image")}
                className={DASHBOARD_FILE_INPUT_CLASS}
              />
              <button
                type="submit"
                className="w-full font-mono text-xs py-3 bg-[#7c3aed] text-[#e8e8ed] hover:bg-[#6d28d9] uppercase tracking-[0.15em]"
              >
                {editing ? "Salvar Alterações" : "Criar Habilidade"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

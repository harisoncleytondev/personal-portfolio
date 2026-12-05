"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { FaGripVertical, FaPen, FaPlus, FaTimes, FaTrash } from "react-icons/fa";
import { toast } from "sonner";
import { createProject, deleteProject, updateProject } from "@/features/projects/actions/projects.actions";
import { reorderItems } from "@/features/dashboard/actions/reorder.actions";
import type { ProjectWithMedia } from "@/shared/types/portfolio";
import {
  DASHBOARD_FILE_INPUT_CLASS,
  DASHBOARD_INPUT_CLASS,
  fileToBase64,
} from "@/features/dashboard/utils/file.utils";

interface ProjectFormValues {
  title: string;
  description: string;
  url: string;
  urlRepository: string;
  technologies: string;
  image: FileList;
}

interface ProjectsTabProps {
  projects: ProjectWithMedia[];
  onUpdated: () => void;
}

export function ProjectsTab({ projects, onUpdated }: ProjectsTabProps) {
  const [orderedProjects, setOrderedProjects] = useState<ProjectWithMedia[]>(projects);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<ProjectWithMedia | null>(null);
  const dragIndexRef = useRef<number | null>(null);

  const form = useForm<ProjectFormValues>();

  useEffect(() => {
    setOrderedProjects(projects);
  }, [projects]);

  const openCreateModal = () => {
    setEditing(null);
    form.reset({
      title: "",
      description: "",
      url: "",
      urlRepository: "",
      technologies: "",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (project: ProjectWithMedia) => {
    setEditing(project);
    form.reset({
      title: project.title,
      description: project.description,
      url: project.url,
      urlRepository: project.urlRepository,
      technologies: project.languages.join(", "),
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (values: ProjectFormValues) => {
    setIsModalOpen(false);
    const toastId = toast.loading(editing ? "Atualizando projeto..." : "Criando projeto...");

    try {
      const languages = values.technologies
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const file = values.image?.[0];
      const image = file ? await fileToBase64(file) : undefined;

      const payload: Record<string, unknown> = {
        title: values.title,
        description: values.description,
        url: values.url,
        urlRepository: values.urlRepository,
        languages,
        ...(image ? { image } : {}),
      };

      const result = editing
        ? await updateProject(editing.id, payload)
        : await createProject(payload);

      if (result.success) {
        onUpdated();
        form.reset();
        setEditing(null);
        toast.success(
          editing ? "Projeto atualizado com sucesso!" : "Projeto criado com sucesso!",
          { id: toastId }
        );
      } else {
        toast.error(result.error || "Erro ao salvar projeto.", { id: toastId });
      }
    } catch {
      toast.error("Erro ao processar projeto.", { id: toastId });
    }
  };

  const handleDelete = async (id: string) => {
    const toastId = toast.loading("Deletando projeto...");
    const result = await deleteProject(id);
    if (result.success) {
      onUpdated();
      toast.success("Projeto deletado com sucesso!", { id: toastId });
    } else {
      toast.error(result.error || "Erro ao deletar projeto.", { id: toastId });
    }
  };

  const handleDrop = async (targetIndex: number) => {
    const fromIndex = dragIndexRef.current;
    dragIndexRef.current = null;
    if (fromIndex === null || fromIndex === targetIndex) return;

    const updated = [...orderedProjects];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(targetIndex, 0, moved);
    setOrderedProjects(updated);

    const payload = updated.map((item, idx) => ({ id: item.id, order: idx }));
    const result = await reorderItems(payload, "project");
    if (result.success) {
      onUpdated();
      toast.success("Ordem atualizada!");
    } else {
      toast.error("Erro ao reordenar projetos.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="font-mono text-lg font-bold text-[#e8e8ed]">
          Projetos ({orderedProjects.length})
        </h2>
        <button
          type="button"
          onClick={openCreateModal}
          className="font-mono text-xs px-4 py-2.5 bg-[#7c3aed] text-[#e8e8ed] hover:bg-[#6d28d9] transition-all uppercase tracking-[0.1em] flex items-center gap-2"
        >
          <FaPlus /> Novo Projeto
        </button>
      </div>

      <div className="space-y-3">
        {orderedProjects.map((project, index) => (
          <div
            key={project.id}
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
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-[#8888a0] truncate">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Editar projeto"
                onClick={() => openEditModal(project)}
                className="p-2 border border-[#2a2a40] text-[#8888a0] hover:text-[#e8e8ed] hover:border-[#7c3aed]/50 transition-colors"
              >
                <FaPen className="text-xs" />
              </button>
              <button
                type="button"
                aria-label="Deletar projeto"
                onClick={() => handleDelete(project.id)}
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
                {editing ? "Editar Projeto" : "Novo Projeto"}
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
              <textarea
                rows={3}
                placeholder="Descrição"
                {...form.register("description", { required: true })}
                className={DASHBOARD_INPUT_CLASS}
              />
              <input
                type="url"
                placeholder="URL do projeto"
                {...form.register("url", { required: true })}
                className={DASHBOARD_INPUT_CLASS}
              />
              <input
                type="url"
                placeholder="URL do repositório"
                {...form.register("urlRepository", { required: true })}
                className={DASHBOARD_INPUT_CLASS}
              />
              <input
                type="text"
                placeholder="Tecnologias (separadas por vírgula)"
                {...form.register("technologies", { required: true })}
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
                {editing ? "Salvar Alterações" : "Criar Projeto"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { FaLock, FaServer, FaUser } from "react-icons/fa";
import { toast } from "sonner";
import { useLogin } from "@/features/auth/hooks/use-login";
import type { LoginDTO } from "@/shared/types/portfolio";

export default function LoginPage() {
  const { mutate, isPending } = useLogin();
  const router = useRouter();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const data: LoginDTO = {
      username: String(formData.get("username") || ""),
      password: String(formData.get("password") || ""),
    };

    mutate(data, {
      onSuccess: () => router.push("/dashboard"),
      onError: () => toast.error("Credenciais inválidas. Acesso negado."),
    });
  };

  return (
    <div className="relative min-h-screen w-full bg-[#08080e] flex items-center justify-center p-6 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-workbench-grid [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)]"
      />

      <div className="relative z-10 w-full max-w-md rounded-lg bg-[#0f0f1a] border border-[#1d1d2e] shadow-2xl overflow-hidden">
        <div className="px-6 py-5 bg-[#0b0b14] border-b border-[#1d1d2e] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md bg-[#7c3aed]/15 border border-[#7c3aed]/30 flex items-center justify-center text-[#7c3aed]">
              <FaServer className="text-sm" />
            </div>
            <div>
              <h1 className="font-mono text-sm font-semibold text-[#ececf2]">
                ~/admin/login
              </h1>
              <p className="font-sans text-xs text-[#9898b0]">
                Acesso restrito ao painel
              </p>
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-[#22c55e]" />
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-7 flex flex-col gap-5">
          <div>
            <label className="font-mono text-xs text-[#9898b0] flex items-center gap-2 mb-1.5">
              <FaUser className="text-[11px] text-[#7c3aed]" /> Identificação
            </label>
            <input
              type="text"
              name="username"
              required
              className="w-full rounded-md bg-[#08080e] p-3 border border-[#2c2c42] outline-none text-sm font-sans text-[#ececf2] focus:border-[#7c3aed] transition-colors placeholder:text-[#5c5c76]"
              placeholder="username"
              autoComplete="username"
            />
          </div>

          <div>
            <label className="font-mono text-xs text-[#9898b0] flex items-center gap-2 mb-1.5">
              <FaLock className="text-[11px] text-[#7c3aed]" /> Senha
            </label>
            <input
              type="password"
              name="password"
              required
              className="w-full rounded-md bg-[#08080e] p-3 border border-[#2c2c42] outline-none text-sm font-sans text-[#ececf2] focus:border-[#7c3aed] transition-colors placeholder:text-[#5c5c76]"
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="mt-2 w-full rounded-md bg-[#7c3aed] text-[#ececf2] py-3 hover:bg-[#6d28d9] active:scale-[0.99] transition-all font-mono font-medium text-xs disabled:opacity-60"
          >
            {isPending ? "Autenticando..." : "Autenticar"}
          </button>

          <Link
            href="/"
            className="text-center font-mono text-xs text-[#5c5c76] hover:text-[#9898b0] transition-colors"
          >
            Voltar ao portfólio
          </Link>
        </form>
      </div>
    </div>
  );
}

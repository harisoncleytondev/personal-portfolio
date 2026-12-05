import { useMutation } from "@tanstack/react-query";
import type { LoginDTO } from "@/shared/types/portfolio";

export function useLogin() {
  return useMutation({
    mutationFn: async (data: LoginDTO) => {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "same-origin",
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({ message: "Authentication failed." }));
        throw new Error(body.message || "Authentication failed.");
      }
    },
  });
}

export function useLogout() {
  return useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/login/logout", {
        method: "POST",
        credentials: "same-origin",
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({ message: "Logout failed." }));
        throw new Error(body.message || "Logout failed.");
      }
    },
  });
}

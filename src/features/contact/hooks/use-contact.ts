import { useMutation } from "@tanstack/react-query";
import type { ContactDTO } from "@/shared/types/portfolio";

export function useContact() {
  return useMutation({
    mutationFn: async (payload: ContactDTO) => {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({ error: "Failed to send email." }));
        throw new Error(body.error || "Failed to send email.");
      }
    },
  });
}

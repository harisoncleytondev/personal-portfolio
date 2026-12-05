"use client";

import type { Settings } from "@prisma/client";
import type { FormEvent } from "react";
import { FaEnvelope, FaPaperPlane, FaWhatsapp } from "react-icons/fa";
import { IoLogoGithub, IoLogoInstagram, IoLogoLinkedin } from "react-icons/io";
import { toast } from "sonner";
import { useContact } from "@/features/contact/hooks/use-contact";

type FooterSectionProps = Pick<
  Settings,
  "email" | "phone" | "instagram" | "github" | "linkedin"
>;

export function FooterSection({
  email,
  phone,
  instagram,
  github,
  linkedin,
}: FooterSectionProps) {
  const { mutate: sendContact, isPending } = useContact();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const toastId = toast.loading("Enviando mensagem...");
    const formData = new FormData(form);
    const name = String(formData.get("name") || "");
    const senderEmail = String(formData.get("email") || "");
    const message = String(formData.get("message") || "");

    sendContact(
      { name, email: senderEmail, message },
      {
        onSuccess: () => {
          toast.success("Mensagem enviada com sucesso!", { id: toastId });
          form.reset();
        },
        onError: () =>
          toast.error("Não foi possível enviar a mensagem. Tente novamente.", {
            id: toastId,
          }),
      }
    );
  };

  const whatsappLink = phone
    ? `https://wa.me/55${phone.replace(/\D/g, "")}`
    : "#";

  return (
    <footer
      id="page-contact"
      className="bg-[#08080e] pt-24 pb-12 px-6 border-t border-[#1d1d2e]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-xs text-[#a78bfa] mb-2">
                ~/portfolio/contact
              </p>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#ececf2] tracking-tight">
                Vamos conversar
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#9898b0] mt-3 leading-relaxed">
                Aberto a oportunidades de engenharia backend, projetos sob
                demanda e parcerias técnicas.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 rounded-lg bg-[#0f0f1a] border border-[#1d1d2e]">
                <div className="w-10 h-10 rounded-md bg-[#161625] border border-[#2c2c42] flex items-center justify-center shrink-0">
                  <FaEnvelope className="text-[#7c3aed] text-base" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[11px] text-[#8b8ba7]">
                    email
                  </span>
                  <p className="font-mono text-sm text-[#ececf2] truncate">
                    {email}
                  </p>
                </div>
              </div>

              <div className="flex gap-2.5">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-10 h-10 rounded-md border border-[#2c2c42] bg-[#0f0f1a] flex items-center justify-center text-[#9898b0] hover:text-[#22c55e] hover:border-[#22c55e]/50 transition-colors"
                >
                  <FaWhatsapp className="text-lg" />
                </a>
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-md border border-[#2c2c42] bg-[#0f0f1a] flex items-center justify-center text-[#9898b0] hover:text-[#ececf2] hover:border-[#7c3aed]/50 transition-colors"
                >
                  <IoLogoGithub className="text-lg" />
                </a>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-md border border-[#2c2c42] bg-[#0f0f1a] flex items-center justify-center text-[#9898b0] hover:text-[#ececf2] hover:border-[#7c3aed]/50 transition-colors"
                >
                  <IoLogoLinkedin className="text-lg" />
                </a>
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-md border border-[#2c2c42] bg-[#0f0f1a] flex items-center justify-center text-[#9898b0] hover:text-[#ececf2] hover:border-[#7c3aed]/50 transition-colors"
                >
                  <IoLogoInstagram className="text-lg" />
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 rounded-lg bg-[#0f0f1a] border border-[#1d1d2e] p-6 sm:p-8 flex flex-col gap-5"
          >
            <div className="flex items-center gap-2 pb-3 border-b border-[#1d1d2e]">
              <span className="w-2 h-2 rounded-full bg-[#22c55e]" />
              <span className="font-mono text-xs text-[#9898b0]">
                SEND_MAIL.sh
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-mono text-xs text-[#9898b0] block mb-1.5">
                  Nome
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Seu nome"
                  className="w-full rounded-md bg-[#08080e] border border-[#2c2c42] px-3.5 py-2.5 font-sans text-sm text-[#ececf2] outline-none focus:border-[#7c3aed] transition-colors placeholder:text-[#5c5c76]"
                />
              </div>

              <div>
                <label className="font-mono text-xs text-[#9898b0] block mb-1.5">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="seu@email.com"
                  className="w-full rounded-md bg-[#08080e] border border-[#2c2c42] px-3.5 py-2.5 font-sans text-sm text-[#ececf2] outline-none focus:border-[#7c3aed] transition-colors placeholder:text-[#5c5c76]"
                />
              </div>
            </div>

            <div>
              <label className="font-mono text-xs text-[#9898b0] block mb-1.5">
                Mensagem
              </label>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Conte um pouco sobre o projeto ou oportunidade..."
                className="w-full rounded-md bg-[#08080e] border border-[#2c2c42] px-3.5 py-2.5 font-sans text-sm text-[#ececf2] outline-none focus:border-[#7c3aed] transition-colors placeholder:text-[#5c5c76] resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="font-mono text-xs font-medium px-5 py-3 rounded-md bg-[#7c3aed] text-[#ececf2] hover:bg-[#6d28d9] active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <FaPaperPlane className="text-[11px]" />
              {isPending ? "Enviando..." : "Enviar mensagem"}
            </button>
          </form>
        </div>

        <div className="mt-16 pt-6 border-t border-[#1d1d2e] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-[#8b8ba7]">
          <p>
            <span className="text-[#7c3aed]">©</span> {new Date().getFullYear()}{" "}
            Harison Cleyton
          </p>
          <p>
            Até mais, leitor curioso{" "}
            <span className="animate-cursor-blink text-[#ececf2]">▌</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

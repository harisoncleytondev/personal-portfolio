"use client";

import type { Settings } from "@prisma/client";
import Link from "next/link";
import { useState } from "react";
import { AiFillInstagram } from "react-icons/ai";
import { FaLinkedin } from "react-icons/fa6";
import { IoLogoGithub, IoMdClose, IoMdMenu } from "react-icons/io";

type NavbarProps = Pick<Settings, "github" | "instagram" | "linkedin">;

const NAV_ITEMS = [
  { label: "#inicio", href: "#page-home" },
  { label: "#tecnologias", href: "#page-skills" },
  { label: "#projetos", href: "#page-projects" },
  { label: "#qualificacoes", href: "#page-certificates" },
  { label: "#contato", href: "#page-contact" },
] as const;

export function Navbar({ github, instagram, linkedin }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-[#1d1d2e] bg-[#08080e]/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3.5">
        <Link
          href="/dashboard"
          className="font-mono text-sm text-[#9898b0] hover:text-[#ececf2] transition-colors flex items-center gap-1.5"
        >
          <span className="text-[#5c5c76]">~</span>
          <span className="text-[#7c3aed] font-semibold">$</span>
          <span className="text-[#ececf2] font-medium">harison</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 font-mono text-xs">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[#9898b0] hover:text-[#ececf2] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-8 h-8 rounded-md border border-[#1d1d2e] bg-[#0f0f1a] flex items-center justify-center text-sm text-[#9898b0] hover:text-[#ececf2] hover:border-[#2c2c42] transition-colors"
          >
            <IoLogoGithub />
          </a>
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="w-8 h-8 rounded-md border border-[#1d1d2e] bg-[#0f0f1a] flex items-center justify-center text-sm text-[#9898b0] hover:text-[#ececf2] hover:border-[#2c2c42] transition-colors"
          >
            <AiFillInstagram />
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-8 h-8 rounded-md border border-[#1d1d2e] bg-[#0f0f1a] flex items-center justify-center text-sm text-[#9898b0] hover:text-[#ececf2] hover:border-[#2c2c42] transition-colors"
          >
            <FaLinkedin />
          </a>
        </div>

        <button
          type="button"
          aria-label="Alternar menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="md:hidden w-9 h-9 rounded-md border border-[#1d1d2e] bg-[#0f0f1a] flex items-center justify-center text-[#9898b0] hover:text-[#ececf2] text-xl transition-colors"
        >
          {isMobileMenuOpen ? <IoMdClose /> : <IoMdMenu />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-[#1d1d2e] bg-[#08080e]/95 backdrop-blur-md px-6 py-5 space-y-5">
          <nav className="flex flex-col gap-3 font-mono text-xs">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[#9898b0] hover:text-[#ececf2] py-1 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 pt-4 border-t border-[#1d1d2e]">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-md border border-[#1d1d2e] bg-[#0f0f1a] flex items-center justify-center text-base text-[#9898b0] hover:text-[#ececf2]"
            >
              <IoLogoGithub />
            </a>
            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-md border border-[#1d1d2e] bg-[#0f0f1a] flex items-center justify-center text-base text-[#9898b0] hover:text-[#ececf2]"
            >
              <AiFillInstagram />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-md border border-[#1d1d2e] bg-[#0f0f1a] flex items-center justify-center text-base text-[#9898b0] hover:text-[#ececf2]"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import type { Settings } from "@prisma/client";
import Link from "next/link";
import { useState } from "react";
import { AiFillInstagram } from "react-icons/ai";
import { FaLinkedin } from "react-icons/fa6";
import { IoLogoGithub, IoMdClose, IoMdMenu } from "react-icons/io";

type NavbarProps = Pick<Settings, "github" | "instagram" | "linkedin">;

export function Navbar({ github, instagram, linkedin }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-[#1a1a28] bg-[#08080e]/95 backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 md:px-20 py-3 relative">
        <Link
          href="/dashboard"
          className="font-mono text-sm text-[#8888a0] hover:text-[#22c55e] transition-colors"
        >
          <span className="text-[#555570]">~</span>{" "}
          <span className="text-[#7c3aed]">$</span>{" "}
          <span className="text-[#e8e8ed]">harison</span>
        </Link>

        <div className="hidden md:flex gap-4">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-lg text-[#555570] hover:text-[#e8e8ed] transition-colors"
          >
            <IoLogoGithub />
          </a>
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-lg text-[#555570] hover:text-[#e8e8ed] transition-colors"
          >
            <AiFillInstagram />
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-lg text-[#555570] hover:text-[#e8e8ed] transition-colors"
          >
            <FaLinkedin />
          </a>
        </div>

        <button
          type="button"
          aria-label="Alternar menu"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="md:hidden text-[#8888a0] text-2xl"
        >
          {isMobileMenuOpen ? <IoMdClose /> : <IoMdMenu />}
        </button>
      </div>

      <div
        className={`md:hidden absolute top-full left-0 w-full bg-[#08080e] border-b border-[#1a1a28] flex flex-col items-center gap-6 overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? "max-h-64 py-6" : "max-h-0 py-0"
        }`}
      >
        <div className="flex gap-8">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-2xl text-[#555570] hover:text-[#e8e8ed] transition-colors"
          >
            <IoLogoGithub />
          </a>
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-2xl text-[#555570] hover:text-[#e8e8ed] transition-colors"
          >
            <AiFillInstagram />
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-2xl text-[#555570] hover:text-[#e8e8ed] transition-colors"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </header>
  );
}

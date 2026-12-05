"use client";

import type { Certificates } from "@prisma/client";
import { useMemo, useState } from "react";
import { FaExternalLinkAlt, FaSearch } from "react-icons/fa";

interface CertificatesSectionProps {
  certificates: Certificates[];
}

type CertificateFilter = "all" | "completed" | "ongoing";

const FILTER_LABELS: Record<CertificateFilter, string> = {
  all: "Todos",
  completed: "Concluídos",
  ongoing: "Em andamento",
};

function formatIssuedDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("pt-BR", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function CertificatesSection({ certificates }: CertificatesSectionProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<CertificateFilter>("all");
  const [limit, setLimit] = useState(5);

  const filteredCertificates = useMemo(() => {
    const query = searchTerm.toLowerCase();
    return certificates
      .filter((cert) => {
        const matchesSearch =
          cert.title.toLowerCase().includes(query) ||
          cert.institution?.toLowerCase().includes(query);
        if (filter === "completed") return Boolean(matchesSearch && cert.completed);
        if (filter === "ongoing") return Boolean(matchesSearch && !cert.completed);
        return Boolean(matchesSearch);
      })
      .sort((a, b) => a.order - b.order);
  }, [certificates, searchTerm, filter]);

  const visibleCertificates = filteredCertificates.slice(0, limit);

  return (
    <section
      id="page-certificates"
      className="py-24 px-6 border-t border-[#1d1d2e] bg-[#08080e]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-[#a78bfa] mb-2">
              ~/portfolio/certificates
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#ececf2] tracking-tight">
              Qualificações e certificados
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#9898b0] mt-3 leading-relaxed">
              Formações, especializações e certificações técnicas concluídas e
              em andamento.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative flex-1 sm:w-64">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5c5c76] text-xs" />
              <input
                type="text"
                placeholder="Buscar por título ou instituição..."
                className="w-full pl-9 pr-3.5 py-2.5 rounded-md bg-[#0f0f1a] border border-[#2c2c42] font-sans text-xs text-[#ececf2] outline-none focus:border-[#7c3aed] transition-colors placeholder:text-[#5c5c76]"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="inline-flex rounded-md border border-[#2c2c42] bg-[#0f0f1a] p-1">
              {(["all", "completed", "ongoing"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setFilter(option);
                    setLimit(5);
                  }}
                  className={`font-mono text-[11px] px-3 py-1.5 rounded transition-colors ${
                    filter === option
                      ? "bg-[#7c3aed] text-[#ececf2]"
                      : "text-[#9898b0] hover:text-[#ececf2]"
                  }`}
                >
                  {FILTER_LABELS[option]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {visibleCertificates.map((cert) => (
            <div
              key={cert.id}
              className="rounded-lg bg-[#0f0f1a] border border-[#1d1d2e] p-5 hover:border-[#7c3aed]/40 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="font-mono text-xs text-[#9898b0]">
                      {cert.institution || "Instituição"}
                    </span>
                    <span
                      className={`font-mono text-[11px] px-2 py-0.5 rounded-full border ${
                        cert.completed
                          ? "text-[#22c55e] bg-[#22c55e]/10 border-[#22c55e]/25"
                          : "text-[#f59e0b] bg-[#f59e0b]/10 border-[#f59e0b]/25"
                      }`}
                    >
                      {cert.completed ? "Concluído" : "Em andamento"}
                    </span>
                    <span className="font-mono text-[11px] text-[#8b8ba7]">
                      {formatIssuedDate(cert.issuedAt)}
                    </span>
                  </div>

                  <h3 className="font-sans text-base font-semibold text-[#ececf2]">
                    {cert.title}
                  </h3>

                  {cert.description && (
                    <p className="font-sans text-sm text-[#9898b0] mt-1.5 line-clamp-2">
                      {cert.description}
                    </p>
                  )}

                  {cert.languages.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {cert.languages.map((lang) => (
                        <span
                          key={lang}
                          className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#161625] text-[#9898b0] border border-[#1d1d2e]"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 font-mono text-xs px-4 py-2 rounded-md border border-[#2c2c42] text-[#ececf2] hover:border-[#7c3aed]/60 hover:bg-[#161625] transition-colors inline-flex items-center gap-2 self-start sm:self-center"
                  >
                    <FaExternalLinkAlt className="text-[10px]" />
                    Credencial
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredCertificates.length > limit && (
          <div className="flex justify-center mt-8">
            <button
              type="button"
              onClick={() => setLimit((prev) => prev + 5)}
              className="font-mono text-xs px-6 py-3 rounded-md bg-[#0f0f1a] border border-[#2c2c42] text-[#ececf2] hover:border-[#7c3aed]/60 transition-colors"
            >
              <span className="text-[#7c3aed]">$</span> ./load_more.sh
            </button>
          </div>
        )}

        {filteredCertificates.length === 0 && (
          <p className="font-mono text-xs text-[#5c5c76] mt-8">
            {"//"} nenhum resultado encontrado para essa busca.
          </p>
        )}
      </div>
    </section>
  );
}

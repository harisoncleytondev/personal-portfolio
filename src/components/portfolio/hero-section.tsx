import { TypingTitle } from "./typing-title";

const NAV_LINKS = [
  { label: "#inicio", href: "#page-home" },
  { label: "#tecnologias", href: "#page-skills" },
  { label: "#projetos", href: "#page-projects" },
  { label: "#qualificacoes", href: "#page-certificates" },
] as const;

export function HeroSection() {
  return (
    <section
      id="page-home"
      className="min-h-screen flex flex-col justify-center items-center py-20 px-4 gap-10"
    >
      <nav className="flex gap-8 flex-wrap justify-center font-mono text-sm">
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-[#555570] hover:text-[#7c3aed] transition-colors tracking-[0.05em]"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="flex flex-col items-center gap-4 max-w-3xl text-center">
        <div className="font-mono text-[10px] text-[#555570] tracking-[0.3em] uppercase mb-2">
          <span className="text-[#22c55e]">●</span> sistema disponível
        </div>

        <h1 className="font-mono text-3xl md:text-5xl font-bold text-[#e8e8ed] leading-tight">
          <span className="text-[#7c3aed]">$</span> echo &quot;
          <TypingTitle />
          <span className="text-[#555570]">&quot;</span>
          <span className="border-r-2 border-[#22c55e] ml-0.5 animate-cursor-blink">
            &nbsp;
          </span>
        </h1>

        <p className="font-mono text-xs md:text-sm text-[#8888a0] leading-relaxed max-w-2xl mt-2">
          <span className="text-[#555570]">{"//"}</span> Desenvolvedor backend,
          construo sistemas web robustos — apis resilientes, bancos otimizados e
          código limpo.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <a
            href="#page-contact"
            className="font-mono text-[10px] px-5 py-2.5 bg-[#7c3aed] text-[#e8e8ed] hover:bg-[#6d28d9] active:scale-[0.97] transition-all uppercase tracking-[0.15em]"
          >
            $ ./contato.sh
          </a>
          <a
            href="/api/download/cv"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] px-5 py-2.5 border border-[#2a2a40] text-[#8888a0] hover:text-[#e8e8ed] hover:border-[#555570] active:scale-[0.97] transition-all uppercase tracking-[0.15em]"
          >
            $ ./curriculo.pdf
          </a>
        </div>
      </div>
    </section>
  );
}

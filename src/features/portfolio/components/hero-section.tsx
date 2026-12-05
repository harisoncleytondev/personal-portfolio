import { TypingTitle } from "./typing-title";

export function HeroSection() {
  return (
    <section
      id="page-home"
      className="relative min-h-[92vh] flex flex-col justify-center items-center pt-28 pb-20 px-6 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-workbench-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-full bg-[#7c3aed]/15 blur-[110px]"
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl gap-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1d1d2e] bg-[#0f0f1a]/90 font-mono text-[11px] text-[#9898b0]">
          <span className="w-2 h-2 rounded-full bg-[#22c55e] shadow-[0_0_8px_#22c55e]" />
          <span>sistema disponível para projetos</span>
        </div>

        <h1 className="font-mono text-3xl sm:text-5xl md:text-6xl font-bold text-[#ececf2] tracking-tight leading-[1.15]">
          <span className="text-[#7c3aed]">$</span> echo &quot;
          <TypingTitle />
          <span className="text-[#5c5c76]">&quot;</span>
          <span className="inline-block w-[3px] h-[0.9em] bg-[#22c55e] ml-1 align-middle animate-cursor-blink" />
        </h1>

        <p className="font-sans text-base sm:text-lg text-[#9898b0] leading-relaxed max-w-2xl">
          Desenvolvedor backend focado em construir sistemas web robustos —
          APIs resilientes, bancos de dados otimizados e código limpo pronto
          para produção.
        </p>

        <div className="flex flex-wrap justify-center gap-3.5 pt-2">
          <a
            href="#page-contact"
            className="font-mono text-xs font-medium px-6 py-3 rounded-md bg-[#7c3aed] text-[#ececf2] hover:bg-[#6d28d9] active:scale-[0.98] transition-all shadow-[0_0_24px_rgba(124,58,237,0.3)]"
          >
            $ ./contato.sh
          </a>
          <a
            href="/api/download/cv"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs font-medium px-6 py-3 rounded-md border border-[#2c2c42] bg-[#0f0f1a] text-[#ececf2] hover:border-[#7c3aed]/60 hover:bg-[#161625] active:scale-[0.98] transition-all"
          >
            $ ./curriculo.pdf
          </a>
        </div>
      </div>
    </section>
  );
}

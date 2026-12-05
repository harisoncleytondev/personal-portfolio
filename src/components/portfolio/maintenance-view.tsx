import Link from "next/link";

export function MaintenanceView() {
  return (
    <div className="w-full min-h-screen bg-[#08080e] text-[#e8e8ed] flex flex-col items-center justify-center px-4">
      <div className="max-w-lg text-center">
        <div className="font-mono text-[10px] text-[#f59e0b] tracking-[0.3em] uppercase mb-6">
          <span className="text-[#f59e0b]">●</span> sistema em manutenção
        </div>

        <h1 className="font-mono text-3xl md:text-5xl font-bold text-[#e8e8ed] leading-tight mb-4">
          <span className="text-[#f59e0b]">$</span> ./maintenance.sh
        </h1>

        <p className="font-mono text-xs md:text-sm text-[#8888a0] leading-relaxed">
          <span className="text-[#555570]">{"//"}</span> O portfólio está
          passando por atualizações no momento.
        </p>

        <p className="font-mono text-xs text-[#555570] mt-6">
          <span className="animate-cursor-blink text-[#f59e0b]">_</span> volte
          em breve...
        </p>

        <Link
          href="/dashboard"
          className="inline-block mt-10 font-mono text-[10px] px-5 py-2.5 border border-[#2a2a40] text-[#8888a0] hover:text-[#e8e8ed] hover:border-[#555570] active:scale-[0.97] transition-all uppercase tracking-[0.15em]"
        >
          $ ./admin.sh
        </Link>
      </div>
    </div>
  );
}

import Link from "next/link";

export function MaintenanceView() {
  return (
    <div className="relative w-full min-h-screen bg-[#08080e] text-[#ececf2] flex flex-col items-center justify-center px-6 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-workbench-grid [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)]"
      />
      <div className="relative z-10 max-w-lg w-full bg-[#0f0f1a] border border-[#1d1d2e] rounded-lg p-8 text-center shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#f59e0b]/30 bg-[#f59e0b]/10 font-mono text-[11px] text-[#f59e0b] mb-6">
          <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
          <span>sistema em manutenção</span>
        </div>

        <h1 className="font-mono text-2xl sm:text-4xl font-bold text-[#ececf2] leading-tight mb-3">
          <span className="text-[#f59e0b]">$</span> ./maintenance.sh
        </h1>

        <p className="font-sans text-sm text-[#9898b0] leading-relaxed">
          O portfólio está passando por atualizações no momento. Volte em breve.
        </p>

        <Link
          href="/dashboard"
          className="inline-block mt-8 font-mono text-xs px-5 py-2.5 rounded-md border border-[#2c2c42] text-[#9898b0] hover:text-[#ececf2] hover:border-[#7c3aed]/50 transition-colors"
        >
          $ ./admin.sh
        </Link>
      </div>
    </div>
  );
}

import Link from "next/link";

const activities = [
  { emoji: "🌊", label: "Ocean & waterway collection" },
  { emoji: "🏭", label: "Mechanical recycling" },
  { emoji: "⚗️", label: "Chemical recycling" },
  { emoji: "♻️", label: "Waste aggregation & sorting" },
  { emoji: "🚛", label: "Collection fleet operations" },
  { emoji: "🏗️", label: "Recycling capacity addition" },
];

const steps = [
  {
    n: "01",
    title: "Complete the scoping form",
    desc: "21 questions across 6 sections. Adapts to your project type — collection, recycling, or both.",
  },
  {
    n: "02",
    title: "Receive your conformance report",
    desc: "Blockers, cautions, and green lights against Verra's Plastic Waste Reduction Standard — instantly.",
  },
  {
    n: "03",
    title: "We build your financial model",
    desc: "If your project meets the basic requirements, Halcyon will prepare a detailed financial model and business case.",
  },
  {
    n: "04",
    title: "Proceed to validation",
    desc: "Halcyon guides you through validation, verification, and first credit issuance.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen font-sans">

      {/* Nav */}
      <nav className="bg-white border-b border-hp-border sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo mark */}
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-label="Halcyon Partners">
              <rect width="32" height="32" rx="8" fill="#0D3D3D"/>
              <path d="M8 22 Q16 8 24 22" stroke="#2A7F7F" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              <circle cx="24" cy="22" r="3" fill="#E8A020"/>
            </svg>
            <div>
              <div className="font-semibold text-hp-body text-base leading-tight">Halcyon Partners</div>
              <div className="text-xs text-hp-muted leading-tight">Clarity from complexity.</div>
            </div>
          </div>
          <Link
            href="/scoping"
            className="bg-hp-gold hover:bg-amber-500 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors duration-150"
          >
            Start scoping →
          </Link>
        </div>
      </nav>

      {/* Hero — Deep Ocean dark section */}
      <section className="bg-hp-ocean relative overflow-hidden">
        {/* Gold left bar signature */}
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-hp-gold" />

        <div className="max-w-5xl mx-auto px-6 pt-20 pb-24 pl-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-hp-gold mb-6">
            Verra Plastic Waste Reduction Standard v1.0
          </p>
          <h1 className="text-5xl md:text-6xl font-semibold text-white mb-6 leading-tight max-w-2xl">
            Does your plastic project qualify for Verra credits?
          </h1>
          <p className="text-lg text-white/70 mb-10 max-w-xl leading-relaxed">
            If you own or operate plastic collection or recycling infrastructure, you may hold a significant and recurring revenue stream. Our scoping questionnaire takes 20 minutes and gives you a clear answer.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/scoping"
              className="inline-flex items-center justify-center gap-2 bg-hp-gold hover:bg-amber-500 text-white font-semibold px-8 py-4 rounded-lg text-base transition-colors duration-150"
            >
              Start free scoping →
            </Link>
            <a
              href="mailto:info@halcyon-partners.net"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-lg text-base transition-colors duration-150 border border-white/20"
            >
              Talk to the team
            </a>
          </div>
        </div>
      </section>

      {/* Teal top bar on content — applies to everything below hero */}
      <div className="h-1 bg-hp-teal" />

      {/* Who this is for */}
      <section className="py-20 px-6 bg-hp-parchment">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-hp-teal mb-3">
            Who this is for
          </p>
          <h2 className="text-3xl font-semibold text-hp-body mb-3 max-w-xl">
            Built for project owners and developers
          </h2>
          <p className="text-hp-muted mb-10 max-w-xl">
            If you have access to, or ownership of, plastic that can be diverted from nature or landfill — this is for you.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {activities.map((a) => (
              <div
                key={a.label}
                className="bg-white border border-hp-border rounded-xl p-5"
              >
                <div className="text-2xl mb-3">{a.emoji}</div>
                <div className="font-semibold text-hp-body text-sm">{a.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6 bg-white border-t border-hp-border">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-hp-teal mb-3">
            How it works
          </p>
          <h2 className="text-3xl font-semibold text-hp-body mb-10">
            Four steps to your first credit issuance
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {steps.map((s) => (
              <div
                key={s.n}
                className="bg-hp-parchment border border-hp-border rounded-xl p-7"
              >
                <div className="text-hp-teal font-semibold text-3xl mb-4 opacity-50">
                  {s.n}
                </div>
                <h3 className="font-semibold text-hp-body text-lg mb-2">{s.title}</h3>
                <p className="text-hp-muted text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standard callout */}
      <section className="py-16 px-6 bg-hp-parchment border-t border-hp-border">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white border border-hp-border rounded-2xl p-10">
            <div className="callout-teal mb-6">
              <p className="text-sm font-semibold text-hp-teal">
                Grounded in Verra&apos;s standard
              </p>
            </div>
            <h3 className="font-semibold text-hp-body text-2xl mb-4">
              Every question maps to a specific Verra requirement
            </h3>
            <p className="text-hp-muted leading-relaxed mb-6">
              Our scoping form covers all 21 Pre-Engagement information items from the Verra Plastic Program RFI Master Template. You leave with a clear picture of where you stand before committing to formal validation.
            </p>
            <div className="flex flex-wrap gap-2">
              {["PWRS v1.0", "PWRM0001 Collection", "PWRM0002 Recycling", "Plastic Program Guide v1.01"].map((b) => (
                <span
                  key={b}
                  className="bg-hp-teal-tint text-hp-teal text-xs font-semibold px-3 py-1.5 rounded-full"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-hp-ocean relative">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-hp-gold" />
        <div className="max-w-2xl mx-auto text-center pl-2">
          <h2 className="text-4xl font-semibold text-white mb-4">
            Ready to find out if your project qualifies?
          </h2>
          <p className="text-white/70 mb-8">
            20 minutes. No commitment. A clear picture of your project&apos;s position against Verra&apos;s standard.
          </p>
          <Link
            href="/scoping"
            className="inline-flex items-center gap-2 bg-hp-gold hover:bg-amber-500 text-white font-semibold px-10 py-4 rounded-lg text-base transition-colors duration-150"
          >
            Start free scoping →
          </Link>
          <p className="text-white/30 text-sm mt-5">
            No account required. Responses are confidential.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-hp-border py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="#0D3D3D"/>
              <path d="M8 22 Q16 8 24 22" stroke="#2A7F7F" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              <circle cx="24" cy="22" r="3" fill="#E8A020"/>
            </svg>
            <span className="text-hp-muted text-sm">© 2026 Halcyon Partners. Confidential.</span>
          </div>
          <a href="mailto:info@halcyon-partners.net" className="text-hp-muted hover:text-hp-body text-sm transition-colors">
            info@halcyon-partners.net
          </a>
        </div>
      </footer>
    </div>
  );
}

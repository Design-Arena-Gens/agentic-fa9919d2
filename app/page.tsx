import Link from "next/link";
import { HeroSurface } from "./components/HeroSurface";
import { DataPulse } from "./components/DataPulse";
import clsx from "clsx";

const navLinks = [
  { label: "Platform", href: "#platform" },
  { label: "Solutions", href: "#solutions" },
  { label: "Security", href: "#security" },
  { label: "Resources", href: "#resources" }
];

const proofPoints = [
  { label: "Data sources unified", value: "120+" },
  { label: "Latency drop", value: "-83%" },
  { label: "Agent coverage", value: "37" }
];

const signalSpectrum = [
  {
    title: "Multimodal ingestion",
    body: "Unlock text, tables, audio, logs, and code without schema rewrites."
  },
  {
    title: "Governed intelligence",
    body: "Policy-aware graph resolves ownership, lineage, and retention automatically."
  },
  {
    title: "Agent-to-system sync",
    body: "Orchestrate copilots, analytics, and RPA inside a single workflow fabric."
  }
];

const trustMarks = ["FedRamp-ready", "No shadow AI", "Enterprise-grade SSO", "Fine-grained audit"];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-ink-900">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(79,228,156,0.18),_transparent_40%),radial-gradient(circle_at_bottom,_rgba(80,110,255,0.15),_transparent_55%)]" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-20 pt-10 sm:px-10 lg:pt-12">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10 shadow-[0_0_40px_rgba(114,241,184,0.2)]">
              <span className="text-lg font-semibold text-acid-400">PG</span>
              <span className="absolute inset-0 rounded-2xl border border-white/20" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold tracking-tight text-white">PulseGrid Intelligence</p>
              <p className="text-sm text-white/50">Workflow intelligence for agentic enterprises</p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm text-white/70 lg:flex">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} className="transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Link
              href="#talk"
              className="hidden text-sm text-white/60 transition hover:text-white sm:inline-flex"
            >
              Talk to research
            </Link>
            <Link
              href="#demo"
              className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-ink-900 transition hover:-translate-y-[1px] hover:bg-acid-400"
            >
              Request a build sprint
            </Link>
          </div>
        </header>

        <section className="relative" id="platform">
          <HeroSurface>
            <div className="grid gap-12 px-6 py-14 sm:px-14 lg:grid-cols-[1.08fr_minmax(320px,0.92fr)] lg:items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white/70">
                  <span className="flex items-center gap-2">
                    <span className="inline-flex h-2.5 w-2.5 rounded-full bg-acid-500" />
                    Agentic Workflow Engine
                  </span>
                  <span className="text-white/40">v2.2</span>
                </div>
                <div className="space-y-6">
                  <h1 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                    Turn proprietary sprawl into <span className="text-transparent bg-gradient-to-r from-acid-400 to-white bg-clip-text">workflow intelligence</span> for next-generation AI.
                  </h1>
                  <p className="max-w-xl text-lg text-white/70 sm:text-xl">
                    PulseGrid stitches your documents, tickets, call notes, and data exhaust into a governed signal graph, so multimodal agents can plan, reason, and act with enterprise-grade context.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="#book-intro"
                    className="inline-flex items-center gap-2 rounded-full bg-acid-500 px-5 py-2.5 text-sm font-semibold text-ink-900 shadow-[0_15px_40px_rgba(114,241,184,0.3)] transition hover:-translate-y-[1px] hover:bg-acid-400"
                  >
                    Launch intelligence sprint
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                      <path d="M13.25 5.25a.75.75 0 0 1 1.5 0v10.19l3.22-3.22a.75.75 0 1 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.22 3.22z" />
                    </svg>
                  </Link>
                  <Link href="#demo" className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white">
                    View deployment map
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19.5v-15m0 0L6.75 9.75M12 4.5l5.25 5.25" />
                    </svg>
                  </Link>
                </div>
                <ul className="grid gap-4 sm:grid-cols-3">
                  {proofPoints.map((point) => (
                    <li key={point.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                      <p className="text-2xl font-semibold text-white">{point.value}</p>
                      <p className="mt-1 text-xs uppercase tracking-wide text-white/50">{point.label}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-sm uppercase tracking-[0.3em] text-white/40">Signal fabric</p>
                <DataPulse />
                <div className="grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/70 backdrop-blur">
                  {signalSpectrum.map((item, index) => (
                    <div
                      key={item.title}
                      className={clsx(
                        "rounded-2xl border border-white/5 bg-white/5 p-4 transition",
                        index === 1 && "bg-gradient-to-r from-acid-500/15 to-white/0"
                      )}
                    >
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="mt-1 text-xs text-white/60">{item.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </HeroSurface>
        </section>

        <section className="grid gap-6 rounded-[32px] border border-white/10 bg-gradient-to-br from-white/5 via-white/0 to-white/0 px-10 py-12 text-sm text-white/70 backdrop-blur" id="security">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
            {trustMarks.map((mark) => (
              <span key={mark} className="rounded-full border border-white/10 px-3 py-1 text-white/50">
                {mark}
              </span>
            ))}
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <p className="max-w-xl text-lg text-white/75">
              Every deployment ships with lineage observability, granular policy abstraction, and a zero-trust connector that keeps data in-place. PulseGrid turns compliance into a feature, not a blocker.
            </p>
            <div className="grid gap-3 text-sm text-white/60">
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white">01</span>
                <p>
                  Blueprint your workflow intelligence map alongside our field researchers in a 2-week deep dive.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white">02</span>
                <p>
                  Deploy adaptive pipelines that normalize unstructured data into agent-ready context capsules.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white">03</span>
                <p>
                  Feed orchestrators, copilots, and RPA with live, governed intelligence synchronized to business outcomes.
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-white/10 bg-white/5 px-6 py-6 text-sm text-white/70 backdrop-blur">
          <div className="flex flex-col">
            <span className="font-semibold text-white">Ready to operationalize your agents?</span>
            <span>Book a confidential intelligence lab to see your enterprise signal map in under 10 days.</span>
          </div>
          <Link
            href="#start"
            className="inline-flex items-center gap-2 rounded-full border border-acid-500/40 bg-acid-500/20 px-5 py-2 font-semibold text-acid-400 transition hover:-translate-y-[1px] hover:bg-acid-500/30"
          >
            Reserve a lab window
          </Link>
        </footer>
      </div>
    </main>
  );
}

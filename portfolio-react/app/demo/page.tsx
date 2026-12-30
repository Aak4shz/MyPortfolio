import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DataRainDemo } from "@/components/ui/data-rain";
import CoverflowDemo from "@/components/ui/demo";
import FloatingDockDemo from "@/components/ui/floating-dock-demo";

export const metadata: Metadata = {
  title: "Component demos",
  description: "Try the navigation dock, coverflow carousel, and data rain animation.",
};

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-[#020308] px-4 py-8 text-white sm:p-12">
      <div className="mx-auto max-w-6xl space-y-6">
        <header>
          <Link
            href="/"
            className="glass-button inline-flex min-h-11 items-center gap-2 rounded-xl px-4 font-mono text-sm text-green-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-400"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to portfolio
          </Link>
          <h1 className="mt-6 font-mono text-3xl font-bold">Component demos</h1>
        </header>

        <section className="glass-panel rounded-3xl p-4 sm:p-8">
          <h2 className="mb-4 font-mono text-xl font-bold">Navigation dock</h2>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-8">
            <FloatingDockDemo />
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-4 sm:p-8">
          <h2 className="font-mono text-xl font-bold">Coverflow carousel</h2>
          <p className="mt-2 text-sm text-zinc-300">
            Swipe through the samples, use the buttons, or press the arrow keys while the carousel has focus.
          </p>
          <CoverflowDemo />
        </section>

        <section className="glass-panel rounded-3xl p-4 sm:p-8">
          <h2 className="mb-4 font-mono text-xl font-bold">Data rain</h2>
          <DataRainDemo />
        </section>
      </div>
    </main>
  );
}

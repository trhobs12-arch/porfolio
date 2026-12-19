import Link from "next/link";
import { notFound } from "next/navigation";
import { knowledgeTopics } from "@/lib/knowledge";
import type { Metadata } from "next";

export function generateStaticParams() {
  return knowledgeTopics.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const topic = knowledgeTopics.find((item) => item.slug === slug);
  if (!topic) return {};

  return { title: topic.title, description: topic.summary };
}

export default async function KnowledgeTopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = knowledgeTopics.find((item) => item.slug === slug);
  if (!topic) notFound();

  return (
    <main className="min-h-screen bg-[#fafafa] text-slate-950">
      <header className="border-b border-slate-200 bg-white/90">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6 lg:px-8">
          <Link href="/" className="text-lg font-bold tracking-[-.05em]">TAUFIQ<span className="text-blue-600">.</span></Link>
          <Link href="/#knowledge" className="text-sm font-semibold text-slate-600 transition hover:text-blue-700">← All knowledge topics</Link>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-slate-200 bg-white px-6 py-16 sm:py-20 lg:px-8 lg:py-24">
        <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">Digital Trust & Technical Knowledge · Topic {topic.number}</p>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-[-.06em] sm:text-5xl md:text-6xl">{topic.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 sm:text-xl">{topic.summary}</p>
          <div className="mt-8 flex flex-wrap gap-2">{topic.terms.map((term) => <span key={term} className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800">{term}</span>)}</div>
        </div>
      </section>

      <section className="px-6 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">At a glance</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight">The basic flow</h2>
            <div className="mt-6 space-y-3">
              {topic.steps.map((step, index) => <div key={step} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">0{index + 1}</span><p className="text-sm font-semibold leading-6 text-slate-700">{step}</p></div>)}
            </div>
          </div>
          <div className="space-y-6">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9"><p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">For customers and business teams</p><p className="mt-4 text-lg leading-8 text-slate-700">{topic.plain}</p></article>
            <article className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50/80 to-white p-7 shadow-sm sm:p-9"><p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">Technical view</p><p className="mt-4 leading-8 text-slate-700">{topic.technical}</p></article>
            <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9"><p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Practical example</p><p className="mt-4 leading-8 text-slate-700">{topic.example}</p></article>
            <article className="rounded-3xl border border-cyan-100 bg-cyan-50/50 p-7 sm:p-9"><p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-800">My professional experience</p><p className="mt-4 leading-8 text-slate-700">{topic.experience}</p></article>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white px-6 py-12 lg:px-8">
        <div className="mx-auto max-w-6xl"><h2 className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Technical references</h2><ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">{topic.sources.map((source) => <li key={source.href}><a className="text-sm font-semibold text-blue-700 underline decoration-blue-200 underline-offset-4 hover:text-blue-900" href={source.href} target="_blank" rel="noreferrer">{source.label} ↗</a></li>)}</ul></div>
      </section>

      <footer className="px-6 py-10 lg:px-8"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 sm:flex-row"><Link href="/#knowledge" className="text-sm font-bold text-slate-700 hover:text-blue-700">← Explore other knowledge topics</Link><Link href="/#projects" className="text-sm font-bold text-slate-700 hover:text-blue-700">View featured projects →</Link></div></footer>
    </main>
  );
}

import Link from "next/link";
import { SectionHeading } from "@/components/portfolio";

export type ProjectCaseStudy = {
  title: string;
  category: string;
  challenge: string;
  deliveryContext: string;
  overview: string;
  contribution: string[];
  value: string;
  technologies: string[];
};

export function ProjectCaseStudyPage({ study }: { study: ProjectCaseStudy }) {
  return (
    <main className="min-h-screen bg-[#fafafa] text-slate-950">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6 lg:px-8">
          <Link href="/" className="text-lg font-bold tracking-[-.05em]">TAUFIQ<span className="text-blue-600">.</span></Link>
          <Link href="/#projects" className="text-sm font-semibold text-slate-600 transition hover:text-blue-700">← Back to projects</Link>
        </div>
      </header>
      <section className="border-b border-slate-200 bg-white px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow text-xs font-bold uppercase text-blue-700">Selected project · {study.category}</p>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-[-.06em] sm:text-5xl md:text-7xl">{study.title}</h1>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Project challenge &amp; context</p>
          <p className="mt-2 max-w-3xl text-lg leading-8 text-slate-600">{study.challenge}</p>
        </div>
      </section>
      <section className="px-6 py-14 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-12">
          <SectionHeading eyebrow="Project overview" title="The work in context." />
          <p className="text-base leading-8 text-slate-600 sm:text-lg">{study.overview}</p>
        </div>
      </section>
      <section className="border-y border-slate-200 bg-white px-6 py-14 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-12">
          <SectionHeading eyebrow="My involvement & technical approach" title="How I contributed." />
          <ul className="space-y-3">{study.contribution.map((item) => <li key={item} className="border-b border-slate-200 pb-3 leading-7 text-slate-700">{item}</li>)}</ul>
        </div>
      </section>
      <section className="px-6 py-14 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-12">
          <SectionHeading eyebrow="Outcome / delivery focus" title="The implementation focus." />
          <div><p className="text-base leading-8 text-slate-600 sm:text-lg">{study.value}</p><p className="mt-5 text-xs leading-5 text-slate-500">{study.deliveryContext}</p><p className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Technologies &amp; platforms</p><div className="mt-4 flex flex-wrap gap-2">{study.technologies.map((item) => <span key={item} className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800">{item}</span>)}</div></div>
        </div>
      </section>
      <section className="bg-slate-950 px-6 py-14 text-white lg:px-8"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 sm:flex-row sm:items-center"><div><p className="eyebrow text-xs font-bold uppercase text-blue-300">Continue exploring</p><h2 className="mt-2 text-2xl font-bold tracking-[-.04em]">Digital trust and enterprise delivery.</h2></div><a href="mailto:fiqtau8@gmail.com" className="w-fit rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950">Get in touch</a></div></section>
    </main>
  );
}

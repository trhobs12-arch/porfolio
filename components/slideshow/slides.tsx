"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { knowledgeTopics } from "@/lib/knowledge";

const projects = [
  { title: "Certificate Lifecycle Management", category: "Digital trust · PKI", description: "Certificate lifecycle workflows, product implementation and integration support.", href: "/projects/certificate-lifecycle-management", tags: ["PKI", "CLM", "REST API", "SSL/TLS"] },
  { title: "Enterprise S/MIME Integration", category: "Digital trust · Email security", description: "Certificate enrollment and lifecycle workflows for enterprise email security.", href: "/projects/smime-integration", tags: ["S/MIME", "PKI", "X.509", "API"] },
  { title: "Certificate Authority API Integration", category: "API integration · PKI", description: "REST and SOAP API testing for certificate lifecycle operations.", href: "/projects/ca-api-integration", tags: ["REST", "SOAP", "OAuth 2.0", "Postman"] },
  { title: "Enterprise System Integration", category: "Enterprise delivery", description: "Requirements, integration, testing and deployment support across enterprise systems.", href: "/projects/enterprise-system-integration", tags: ["API", "SIT", "UAT", "Integration"] },
];

function NetworkIllustration({ compact = false, variant = "network" }: { compact?: boolean; variant?: string }) {
  const glowId = `${variant}-glow`;
  const lineId = `${variant}-line`;
  return (
    <svg className="h-full w-full" viewBox="0 0 600 600" role="img" aria-label="Abstract digital trust network illustration" fill="none">
      <defs>
        <radialGradient id={glowId}><stop stopColor="#60a5fa" stopOpacity=".25"/><stop offset="1" stopColor="#dbeafe" stopOpacity="0"/></radialGradient>
        <linearGradient id={lineId} x1="80" y1="80" x2="520" y2="520"><stop stopColor="#93c5fd"/><stop offset="1" stopColor="#22d3ee" stopOpacity=".45"/></linearGradient>
      </defs>
      <circle cx="300" cy="300" r="260" fill={`url(#${glowId})`} />
      {[120, 190, 270].map((radius) => <circle key={radius} cx="300" cy="300" r={radius} stroke="#bfdbfe" strokeOpacity={compact ? ".42" : ".65"} strokeDasharray={radius === 270 ? "3 10" : "none"} />)}
      <g strokeWidth="1.5">
        <path d="M300 300 300 67M300 300 505 181M300 300 485 456M300 300 112 467M300 300 91 175" stroke={`url(#${lineId})`} />
        <path d="M300 67 505 181 485 456 112 467 91 175Z" stroke={`url(#${lineId})`} strokeOpacity=".48" />
        <path d="M91 175 390 115 485 456 174 351Z" stroke={`url(#${lineId})`} strokeOpacity=".35" />
      </g>
      <g fill="#fff" stroke="#60a5fa" strokeWidth="2">
        <circle cx="300" cy="67" r="10"/><circle cx="505" cy="181" r="10"/><circle cx="485" cy="456" r="10"/><circle cx="112" cy="467" r="10"/><circle cx="91" cy="175" r="10"/>
      </g>
      <circle cx="300" cy="300" r="63" fill="#fff" stroke="#60a5fa" strokeWidth="2" />
      <circle cx="300" cy="300" r="73" stroke="#dbeafe" strokeWidth="8" strokeOpacity=".65" />
      <path d="M300 267 326 278V299C326 318 313 330 300 336C287 330 274 318 274 299V278L300 267Z" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
      <path d="m289 301 8 8 15-17" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IntroductionSlide() {
  return (
    <div className="relative mx-auto flex min-h-full max-w-[1600px] items-center px-6 py-8 sm:px-10 lg:px-16">
      <div className="pointer-events-none absolute -right-20 top-1/2 h-[min(78vh,760px)] w-[min(78vh,760px)] -translate-y-1/2 opacity-75 sm:right-0 lg:right-[5%]" aria-hidden="true"><NetworkIllustration variant="introduction-network" /></div>
      <div className="relative grid w-full items-center gap-10 lg:grid-cols-[1fr_0.72fr] lg:gap-16">
        <div className="order-2 max-w-3xl lg:order-1">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-blue-700"><span className="h-px w-9 bg-blue-600"/>Digital trust · Product engineering</p>
          <h1 className="mt-6 text-5xl font-bold leading-[.93] tracking-[-.07em] text-slate-950 sm:text-7xl lg:text-[clamp(4rem,7.5vw,7.4rem)]">Muhammad<br/><span className="text-blue-700">Taufiq.</span></h1>
          <p className="mt-6 max-w-2xl text-xl font-medium leading-8 text-slate-700 sm:text-2xl">Product Engineer at <span className="text-slate-950">MSC Trustgate.com Sdn. Bhd.</span></p>
          <p className="mt-3 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">Connecting digital trust technologies, enterprise systems and practical implementation.</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#projects" className="rounded-full bg-blue-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-950">Explore my work <span aria-hidden="true">→</span></a><a href="#contact" className="rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-sm font-bold text-slate-800 transition hover:border-blue-300 hover:text-blue-800">Get in touch</a></div>
        </div>
        <div className="relative order-1 mx-auto w-full max-w-[190px] sm:max-w-[310px] lg:order-2 lg:max-w-[390px]">
          <div className="absolute -inset-5 rounded-[2.6rem] border border-blue-200/70" aria-hidden="true"/><div className="absolute -inset-10 rounded-[3rem] border border-dashed border-cyan-200/80" aria-hidden="true"/>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-[6px] border-white bg-slate-100 shadow-[0_34px_100px_rgba(30,64,175,.22)] ring-1 ring-blue-100">
            <Image src="/images/profile/taufiq.jpg" alt="Muhammad Taufiq" fill priority sizes="(max-width: 640px) 72vw, (max-width: 1024px) 310px, 390px" className="object-cover object-[center_28%]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-white/10" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 px-5 pb-5 pt-12 text-white"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">Product Engineer</p><p className="mt-1 text-sm font-semibold">Digital Trust &amp; Enterprise Integration</p></div>
          </div>
          <div className="absolute -bottom-5 -left-8 hidden rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-xl shadow-blue-950/10 backdrop-blur sm:block"><span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700">Current role</span><span className="mt-1 block text-xs font-semibold text-slate-700">MSC Trustgate.com</span></div>
        </div>
      </div>
    </div>
  );
}

export function AboutSlide() {
  return (
    <div className="mx-auto grid min-h-full max-w-[1500px] items-center gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20 lg:px-16">
      <div><p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700">About me</p><h2 className="mt-5 max-w-xl text-4xl font-bold leading-[1.02] tracking-[-.06em] sm:text-6xl">Technology that makes sense in the real world.</h2><p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">A product engineer working where digital trust, business needs and technical delivery meet.</p><div className="mt-8 h-px w-20 bg-blue-600" /></div>
      <div className="space-y-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
        <p>I am a Product Engineer at MSC Trustgate.com Sdn. Bhd., specialising in digital trust technologies, product implementation and enterprise system integration.</p>
        <p>My experience spans digital certificates, Public Key Infrastructure (PKI), Certificate Lifecycle Management (CLM), S/MIME, digital signing solutions and API integration. I work across technical implementation, requirements analysis, product testing, proof of concepts, troubleshooting and solution delivery.</p>
        <p>Previously, I progressed from Project Engineer to Project Team Lead at Gross Synergy, gaining experience in enterprise system implementation, e-commerce solutions, API integration, project coordination and cross-functional team collaboration.</p>
        <p className="font-semibold text-slate-900">I enjoy connecting technology, business requirements and practical implementation to deliver effective enterprise solutions.</p>
      </div>
    </div>
  );
}

export function ExpertiseSlide() {
  const groups = [
    { title: "Digital trust & PKI", items: ["Public Key Infrastructure", "Digital certificates", "Certificate Authorities", "Certificate issuance & management"] },
    { title: "Certificate technologies", items: ["SSL / TLS", "S/MIME", "Certificate Lifecycle Management", "ACME protocol"] },
    { title: "Integration & enterprise", items: ["REST API", "SOAP API", "Enterprise system integration", "Digital signing integration"] },
    { title: "Implementation & validation", items: ["Product installation & configuration", "API testing", "POC & technical evaluation", "SIT / UAT support", "Troubleshooting"] },
  ];
  return (
    <div className="mx-auto grid min-h-full max-w-[1500px] items-center gap-7 px-6 py-7 sm:px-10 lg:grid-cols-[.78fr_1.22fr] lg:gap-12 lg:px-16">
      <div className="relative mx-auto aspect-square w-full max-w-[350px] lg:order-2"><NetworkIllustration compact variant="expertise-network"/><span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-blue-800">Digital<br/>Trust</span></div>
      <div className="lg:order-1"><p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700">Technical expertise</p><h2 className="mt-4 max-w-2xl text-4xl font-bold leading-[1.02] tracking-[-.06em] sm:text-5xl">Trust, connected across the stack.</h2><p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">Technical understanding applied through product implementation, testing and enterprise integration.</p><div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">{groups.map((group) => <div key={group.title} className="border-t border-blue-100 pt-3"><h3 className="text-sm font-bold text-slate-900">{group.title}</h3><p className="mt-2 text-xs leading-5 text-slate-600 sm:text-sm">{group.items.join(" · ")}</p></div>)}</div></div>
    </div>
  );
}

export function ExperienceSlide() {
  const roles = [
    {
      period: "2026 – Present",
      position: "Product Engineer",
      company: "MSC Trustgate.com Sdn. Bhd.",
      summary: "Implements and delivers Digital Trust solutions across SSL/TLS, S/MIME, CLM, digital signing and email security. Coordinates REST and SOAP integrations and supports requirements analysis, product evaluation, POCs, testing, UAT, troubleshooting, demonstrations, training and documentation.",
      highlights: ["Digital Trust delivery", "REST / SOAP integration", "Product evaluation & POCs", "Customer consultation & training"],
      current: true,
    },
    {
      period: "2025 – 2026",
      position: "Project Engineer → Project Team Lead",
      company: "Gross Synergy Sdn. Bhd.",
      summary: "Supported end-to-end system implementation and API integration across enterprise, e-commerce, inventory, POS, Smart Trolley and payment gateway solutions. Coordinated business analysis, Gantt-based planning, teams, stakeholders, vendors, SIT/UAT and issue resolution.",
      highlights: ["Project planning & Gantt scheduling", "Business analysis", "Stakeholder & vendor coordination", "SIT / UAT", "Root cause analysis"],
      current: false,
    },
    {
      period: "2024",
      position: "Network Engineer",
      company: "REDtone Engineering and Network Services Sdn. Bhd.",
      summary: "Managed VMware vSphere server infrastructure and PRTG network monitoring, including IP, DNS and external connectivity. Supported server patching, incident reporting and ITSM / ISMS compliance activities.",
      highlights: ["VMware vSphere", "PRTG Network Monitor", "IP, DNS & connectivity", "Server patching", "ISO/IEC 20000 & 27001"],
      current: false,
    },
    {
      period: "2024",
      position: "IT Trainee (Internship)",
      company: "Agensi Kaunseling dan Pengurusan Kredit (AKPK)",
      summary: "Supported IT operations through asset and inventory management, Level 1 laptop and printer support, Active Directory account administration, device setup, vendor coordination and IT documentation.",
      highlights: ["IT asset & inventory management", "Level 1 user support", "Active Directory", "Vendor coordination & documentation"],
      current: false,
    },
  ];

  return (
    <div className="mx-auto flex min-h-full max-w-[1500px] flex-col justify-center px-6 py-7 sm:px-10 lg:px-16">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700">Professional experience</p><h2 className="mt-3 max-w-3xl text-4xl font-bold tracking-[-.06em] sm:text-5xl">From technical engineering to product delivery.</h2></div><p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">Reverse chronological</p></div>
      <div aria-label="Employment timeline" className="relative mt-6 border-y border-slate-200">
        {roles.map((role, index) => (
          <article key={role.company} className={`grid gap-2 border-slate-200 py-4 sm:grid-cols-[140px_1fr] sm:gap-4 md:grid-cols-[160px_1fr] md:gap-6 ${index < roles.length - 1 ? "border-b" : ""}`}>
            <p className={`text-xs font-bold uppercase tracking-[0.14em] ${role.current ? "text-blue-700" : "text-slate-500"}`}>{role.period}</p>
            <div className="grid gap-2 md:grid-cols-[minmax(220px,.8fr)_minmax(0,1.2fr)] md:gap-6">
              <div><h3 className="text-base font-bold leading-6 text-slate-950 sm:text-lg">{role.position}</h3><p className="break-words text-sm leading-5 text-slate-500">{role.company}</p></div>
              <div><p className="text-sm leading-6 text-slate-600">{role.summary}</p><ul aria-label={`${role.position} highlights`} className="mt-2 flex flex-wrap gap-x-3 gap-y-1">{role.highlights.map((item) => <li key={item} className="text-[10px] font-semibold leading-5 text-blue-800 sm:text-[11px]">{item}</li>)}</ul></div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function ProjectDiagram({ index }: { index: number }) {
  const labels = [
    ["REQUEST", "ISSUE", "TRACK", "RENEW"],
    ["IDENTITY", "CERTIFICATE", "SIGN", "SECURE MAIL"],
    ["CLIENT", "API", "CA", "RESPONSE"],
    ["BUSINESS", "INTEGRATION", "SYSTEM", "DELIVERY"],
  ][index];
  return <svg viewBox="0 0 620 340" className="h-full w-full" role="img" aria-label={`${projects[index].title} technical illustration`}>
    <defs><linearGradient id={`project-gradient-${index}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#eff6ff"/><stop offset="1" stopColor="#ecfeff"/></linearGradient></defs>
    <rect x="1" y="1" width="618" height="338" rx="30" fill={`url(#project-gradient-${index})`} stroke="#dbeafe"/>
    <circle cx="310" cy="168" r="121" stroke="#bfdbfe" strokeDasharray="5 9"/><circle cx="310" cy="168" r="82" stroke="#dbeafe"/>
    <path d="M310 168 310 63M310 168 475 130M310 168 424 275M310 168 174 273M310 168 145 119" stroke="#93c5fd" strokeWidth="2"/>
    <rect x="246" y="137" width="128" height="62" rx="20" fill="white" stroke="#60a5fa" strokeWidth="2"/><text x="310" y="173" textAnchor="middle" fill="#1e3a8a" fontSize="12" fontWeight="700" letterSpacing="2">{index === 2 ? "CA API" : index === 1 ? "S / MIME" : index === 3 ? "SYSTEM" : "CERTIFICATE"}</text>
    {[[310,63],[475,130],[424,275],[174,273],[145,119]].map(([x,y], i) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r="19" fill="white" stroke="#93c5fd"/><text x={x} y={Number(y)+3} textAnchor="middle" fill="#475569" fontSize="6.5" fontWeight="700" letterSpacing=".4">{labels[i % labels.length]}</text></g>)}
    <circle cx="310" cy="168" r="6" fill="#2563eb"/>
  </svg>;
}

export function ProjectsSlide() {
  const [selected, setSelected] = useState(0);
  const project = projects[selected];
  return (
    <div className="mx-auto grid min-h-full max-w-[1500px] items-center gap-8 px-6 py-8 sm:px-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-14 lg:px-16">
      <div><p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700">Featured projects</p><h2 className="mt-4 text-4xl font-bold leading-[1.02] tracking-[-.06em] sm:text-5xl">Selected implementation work.</h2><p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base">Choose a project to preview its focus, then open the full case study.</p>
        <div className="mt-6 border-y border-slate-200">{projects.map((item, index) => <button key={item.href} type="button" onClick={() => setSelected(index)} aria-pressed={selected === index} className={`group flex w-full items-start gap-4 border-b border-slate-200 py-4 text-left last:border-b-0 ${selected === index ? "text-blue-800" : "text-slate-600 hover:text-slate-950"}`}><span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${selected === index ? "bg-blue-600" : "bg-slate-300 group-hover:bg-blue-300"}`} aria-hidden="true"/><span><span className="block text-sm font-bold leading-5 sm:text-base">{item.title}</span><span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400">{item.category}</span></span></button>)}</div>
      </div>
      <article className="overflow-hidden rounded-[2rem] border border-blue-100 bg-white shadow-[0_30px_90px_rgba(15,50,100,.1)]">
        <div className="aspect-[1.8/1] min-h-[160px]"><ProjectDiagram index={selected}/></div>
        <div className="p-6 sm:p-8"><p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">{project.category}</p><h3 className="mt-3 text-2xl font-bold tracking-[-.04em] sm:text-3xl">{project.title}</h3><p className="mt-3 max-w-2xl leading-7 text-slate-600">{project.description}</p><div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-500">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><Link href={project.href} className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700">Open case study <span className="ml-2" aria-hidden="true">↗</span></Link></div>
      </article>
    </div>
  );
}

export function KnowledgeSlide() {
  const descriptions = ["Certificates bind identities to public keys", "Encrypted connections for websites and services", "Certificate-based email signing and encryption", "Manage certificates from request through renewal", "Connect certificate services with APIs and automation"];
  return (
    <div className="mx-auto grid min-h-full max-w-[1500px] items-center gap-9 px-6 py-8 sm:px-10 lg:grid-cols-[.83fr_1.17fr] lg:gap-16 lg:px-16">
      <div className="relative"><div className="absolute -left-10 -top-16 h-64 w-64 rounded-full bg-blue-100/60 blur-3xl" aria-hidden="true"/><div className="relative"><p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700">Digital trust &amp; technical knowledge</p><h2 className="mt-5 max-w-2xl text-4xl font-bold leading-[1.02] tracking-[-.06em] sm:text-6xl">Understanding the technologies behind trust.</h2><p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">Clear explanations for customers and business teams, with a deeper technical view for practitioners.</p><div className="mt-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500"><span className="h-px w-10 bg-blue-500"/>General knowledge, clearly separated from project work</div></div></div>
      <div className="relative border-y border-slate-200">{knowledgeTopics.map((topic, index) => <Link key={topic.slug} href={`/knowledge/${topic.slug}`} className="group flex items-center justify-between gap-4 border-b border-slate-200 py-4 last:border-b-0 sm:py-5"><span className="min-w-0"><span className="block text-base font-bold tracking-tight text-slate-900 transition group-hover:text-blue-800 sm:text-lg">{topic.title}</span><span className="mt-1 block text-xs leading-5 text-slate-500 sm:text-sm">{descriptions[index]}</span></span><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition group-hover:border-blue-300 group-hover:bg-blue-700 group-hover:text-white" aria-hidden="true">↗</span></Link>)}</div>
    </div>
  );
}

export function ContactSlide() {
  return (
    <div className="relative mx-auto flex min-h-full max-w-[1500px] items-center px-6 py-10 sm:px-10 lg:px-16">
      <div className="pointer-events-none absolute -right-32 top-1/2 h-[min(82vh,820px)] w-[min(82vh,820px)] -translate-y-1/2 opacity-65" aria-hidden="true"><NetworkIllustration compact variant="contact-network"/></div>
      <div className="relative grid w-full gap-10 lg:grid-cols-[1fr_.72fr] lg:items-end lg:gap-16">
        <div><p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700">Contact</p><h2 className="mt-5 max-w-4xl text-5xl font-bold leading-[.98] tracking-[-.065em] sm:text-6xl lg:text-7xl">Let&apos;s Connect and Build Digital Trust.</h2><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">Open to professional networking, technology discussions, business collaboration and opportunities in digital trust and enterprise technology.</p><div className="mt-8 flex flex-wrap gap-3"><a href="mailto:fiqtau8@gmail.com" className="rounded-full bg-blue-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-slate-950">Email Muhammad</a><a href="https://www.linkedin.com/in/taufiqramlan" target="_blank" rel="noreferrer" className="rounded-full border border-slate-300 bg-white/90 px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-blue-300 hover:text-blue-800">LinkedIn <span aria-hidden="true">↗</span></a></div></div>
        <div className="border-l-2 border-blue-200 pl-6 sm:pl-8"><p className="text-2xl font-bold text-slate-950">Muhammad Taufiq</p><p className="mt-2 text-sm font-medium text-slate-600">Product Engineer</p><p className="mt-1 text-sm text-slate-500">MSC Trustgate.com Sdn. Bhd.</p><a href="mailto:fiqtau8@gmail.com" className="mt-5 inline-block text-sm font-semibold text-blue-800 underline decoration-blue-200 underline-offset-4">fiqtau8@gmail.com</a></div>
      </div>
    </div>
  );
}

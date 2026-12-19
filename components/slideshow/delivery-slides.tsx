const deliveryPhases = [
  { title: "Understand", detail: "Requirements & dependencies", tag: "Requirements" },
  { title: "Coordinate", detail: "People, vendors & timelines", tag: "Planning" },
  { title: "Implement", detail: "Systems & API integration", tag: "Execution" },
  { title: "Validate", detail: "SIT, UAT & issue resolution", tag: "Validation" },
  { title: "Deliver", detail: "Documentation & handover", tag: "Handover" },
];

export function DeliveryManagementSlide() {
  return (
    <div className="mx-auto flex min-h-full max-w-[1500px] flex-col justify-center px-6 py-8 sm:px-10 lg:px-16">
      <div className="grid gap-5 lg:grid-cols-[.72fr_1.28fr] lg:items-end lg:gap-14">
        <div><p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700">Project &amp; delivery management</p><h2 className="mt-4 max-w-2xl text-4xl font-bold leading-[1.02] tracking-[-.06em] sm:text-6xl">Coordinating the work between idea and delivery.</h2></div>
        <p className="max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">My project experience connects requirements, technical teams, vendors and delivery activities. The workflow below reflects planning and coordination, implementation, validation, documentation and handover.</p>
      </div>

      <div className="relative mt-10">
        <svg className="absolute left-[8%] top-6 hidden h-12 w-[84%] lg:block" viewBox="0 0 1000 50" preserveAspectRatio="none" aria-hidden="true"><path d="M0 25H1000" stroke="#bfdbfe" strokeWidth="2" strokeDasharray="4 7"/><path d="m985 17 12 8-12 8" fill="none" stroke="#3b82f6" strokeWidth="2"/></svg>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {deliveryPhases.map((phase) => (
            <article key={phase.title} className="relative border-l-2 border-blue-200 bg-white/70 py-1 pl-5 lg:border-l-0 lg:border-t-2 lg:pl-0 lg:pt-8">
              <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full border-2 border-white bg-blue-600 shadow-[0_0_0_3px_#dbeafe] lg:left-0 lg:top-[-7px]" aria-hidden="true"/>
              <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-blue-700">{phase.tag}</p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-950">{phase.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{phase.detail}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 border-t border-slate-200 pt-6 sm:grid-cols-3">
        <div><p className="text-xs font-bold text-slate-900">Stakeholder coordination</p><p className="mt-1 text-xs leading-5 text-slate-500">Customer, business, technical teams and vendors.</p></div>
        <div><p className="text-xs font-bold text-slate-900">Delivery visibility</p><p className="mt-1 text-xs leading-5 text-slate-500">Timelines, progress, issues and dependencies.</p></div>
        <div><p className="text-xs font-bold text-slate-900">Implementation support</p><p className="mt-1 text-xs leading-5 text-slate-500">System integration, testing, handover and follow-up.</p></div>
      </div>
    </div>
  );
}

const productStages = [
  { title: "Research", text: "Understand the product space and technical requirements." },
  { title: "Evaluate", text: "Assess solution fit, vendors and integration needs." },
  { title: "Validate", text: "Use POCs, product tests and technical checks." },
  { title: "Implement", text: "Coordinate delivery, integration and customer readiness." },
  { title: "Improve", text: "Document findings and support product enhancement." },
];

export function ProductEngineeringSlide() {
  return (
    <div className="mx-auto grid min-h-full max-w-[1500px] items-center gap-8 px-6 py-8 sm:px-10 lg:grid-cols-[.82fr_1.18fr] lg:gap-16 lg:px-16">
      <div><p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700">Product engineering</p><h2 className="mt-4 max-w-2xl text-4xl font-bold leading-[1.02] tracking-[-.06em] sm:text-6xl">Technical insight, made useful to the product.</h2><p className="mt-5 max-w-xl text-base leading-7 text-slate-600">Product work connects research and requirements with testing, integration, implementation and clear technical communication.</p>
        <div className="mt-7 flex flex-wrap gap-2">{["Requirements analysis", "Product & vendor assessment", "POC & testing", "Implementation", "Documentation", "Stakeholder coordination", "Enhancement support"].map((item) => <span key={item} className="border-b border-blue-200 px-1 py-2 text-xs font-semibold text-slate-700">{item}</span>)}</div>
        <p className="mt-6 text-xs leading-5 text-slate-500">My experience is in product evaluation and delivery contribution. It does not imply ownership of product strategy, roadmaps, budgets or revenue.</p>
      </div>

      <div className="relative border-l border-blue-200 pl-6 sm:pl-10">{productStages.map((stage) => <div key={stage.title} className="relative grid gap-1 border-b border-slate-200 py-3 last:border-b-0 sm:grid-cols-[110px_1fr] sm:gap-5 sm:py-4"><span className="absolute -left-[30px] top-[21px] h-2 w-2 rounded-full bg-blue-600 ring-4 ring-blue-100 sm:-left-[45px]" aria-hidden="true"/><p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">{stage.title}</p><p className="text-sm leading-6 text-slate-600">{stage.text}</p></div>)}<div className="mt-5 rounded-2xl bg-slate-950 px-5 py-4 text-white"><p className="text-[10px] font-bold uppercase tracking-[0.17em] text-blue-300">Relevant solution exposure</p><p className="mt-2 text-sm leading-6 text-slate-200">PKI, digital certificates, SSL/TLS, S/MIME, CLM, digital signing and ACME. Product evaluation includes exposure to SigningHub, DigiCert, Certum and GlobalSign solutions.</p></div></div>
    </div>
  );
}

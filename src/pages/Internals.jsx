import { BookOpenText, ClipboardList, Clock3, FileText, ArrowRight, Sparkles } from 'lucide-react';
import { IA1_META } from '../data/internals/ia1';

const assessments = [
  { id: 'ia-1', title: 'Internal Assessment 1', status: 'Available', description: 'Land, soil, water resources and air pollution.', route: '/internals/ia-1', topics: 'Modules 1, 2 and 3', active: true },
  { id: 'ia-2', title: 'Internal Assessment 2', status: 'Available', description: 'Original IA-2 question paper with 2-, 5- and 10-mark answers, diagrams, source coverage and module resources.', route: '/internals/ia-2', topics: 'Modules 3, 4 and 5', active: true },
  { id: 'ia-3', title: 'Internal Assessment 3', status: 'Coming soon', description: 'The assessment paper and verified answers will be added when the source material is available.', route: null, topics: 'To be announced', active: false },
];

const resources = [
  { module: 1, title: 'Module 1 — Land and Soil', description: 'Land as a resource, deforestation, land-use change, soil health and conservation.' },
  { module: 2, title: 'Module 2 — Water', description: 'Water resources, river linking, groundwater, recharge and seawater ingress.' },
  { module: 3, title: 'Module 3 — Air', description: 'Air pollutants, NAAQS, AQI, health effects and pollution-control equipment.' },
];

export default function Internals() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
      <p className="eyebrow">BCV755B · ACADEMIC ASSESSMENTS</p>
      <div className="mt-3 flex flex-wrap items-start justify-between gap-5">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Internal Assessment Centre</h1>
          <p className="mt-3 text-sm leading-7 text-mute sm:text-base">Prepare for your Conservation of Natural Resources internal assessments with the question paper, structured answer formats and module-wise study resources.</p>
        </div>
        <div className="rounded-2xl border border-line bg-panel px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-mute">Academic year</p>
          <p className="mt-1 text-xl font-bold">{IA1_META.academicYear}</p>
          <p className="mt-1 text-xs text-mute">{IA1_META.year} · {IA1_META.semester}</p>
        </div>
      </div>

      <section className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Course information">
        <div className="card p-4"><p className="text-xs text-mute">Course code</p><p className="mt-1 font-bold">{IA1_META.code}</p></div>
        <div className="card p-4"><p className="text-xs text-mute">Course</p><p className="mt-1 font-bold">{IA1_META.subject}</p></div>
        <div className="card p-4"><p className="text-xs text-mute">Scheme</p><p className="mt-1 font-bold">{IA1_META.scheme}</p></div>
        <div className="card p-4"><p className="text-xs text-mute">Semester</p><p className="mt-1 font-bold">{IA1_META.semester}</p></div>
      </section>

      <section className="mt-9" aria-labelledby="assessment-list-heading">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div><p className="eyebrow">ASSESSMENT PAPERS</p><h2 id="assessment-list-heading" className="mt-1 text-2xl font-bold">Choose your assessment</h2></div>
          <span className="text-xs text-mute">IA-1 and IA-2 content is available</span>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {assessments.map((item, index) => (
            <article key={item.id} className="card flex min-w-0 flex-col p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full border border-line bg-sunk px-3 py-1 text-xs font-semibold">0{index + 1} / 03</span>
                <span className={item.active ? 'rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand' : 'rounded-full bg-sunk px-3 py-1 text-xs font-semibold text-mute'}>{item.status}</span>
              </div>
              <div className="mt-5 grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand"><ClipboardList size={23} /></div>
              <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-mute">{item.description}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-mute">{item.topics}</p>
              <div className="mt-auto pt-5">
                {item.active ? <a href={`#${item.route}`} className="btn-primary inline-flex w-full items-center justify-center gap-2">Open {item.id.toUpperCase()} <ArrowRight size={16} /></a> : <span className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line px-4 py-3 text-sm font-semibold text-mute"><Clock3 size={15} /> Not published yet</span>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-9" aria-labelledby="resources-heading">
        <div className="mb-4"><p className="eyebrow">SOURCE MATERIAL</p><h2 id="resources-heading" className="mt-1 text-2xl font-bold">Internal resources</h2><p className="mt-1 text-sm text-mute">Open the existing module PDFs in the Resource Vault. No duplicate copies are created for this section.</p></div>
        <div className="grid gap-3 md:grid-cols-3">
          {resources.map((item) => (
            <a key={item.module} href={`#/cnr-notes/module/${item.module}`} className="card group flex items-start gap-3 p-4 transition hover:-translate-y-0.5 hover:border-brand/40">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand"><FileText size={19} /></span>
              <span className="min-w-0 flex-1"><strong className="block text-sm">{item.title}</strong><span className="mt-1 block text-xs leading-5 text-mute">{item.description}</span><span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand">Open module resources <ArrowRight size={13} /></span></span>
            </a>
          ))}
        </div>
      </section>

      <div className="mt-8 rounded-2xl border border-line bg-sunk/70 p-4 sm:p-5">
        <div className="flex items-start gap-3"><Sparkles className="mt-0.5 shrink-0 text-brand" size={19} /><div><h2 className="font-bold">How IA-1 is structured</h2><p className="mt-1 text-sm leading-6 text-mute">The paper contains five full questions. Answer any three full questions. Each full question has two 5-mark subquestions, with the OR choices shown in the original structure. The answer library provides 2-mark and 10-mark revision formats in addition to the original 5-mark format.</p></div></div>
      </div>
    </main>
  );
}

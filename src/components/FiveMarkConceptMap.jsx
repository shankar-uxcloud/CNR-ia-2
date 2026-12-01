import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, Expand, Minimize2, ZoomIn, ZoomOut, RotateCcw, Printer, Network } from 'lucide-react';
import DiagramFrame from './DiagramFrame';
import { buildFiveMarkBranches, countFiveMarkMapPoints } from '../lib/fiveMarkConceptMap';

const PALETTES = [
  { name: 'Cyan', border: 'border-cyan-400/70', glow: 'shadow-[0_0_24px_rgba(34,211,238,.13)]', heading: 'text-cyan-200', node: 'border-cyan-300/30 bg-cyan-400/[.08]', dot: 'bg-cyan-300 text-slate-950' },
  { name: 'Emerald', border: 'border-emerald-400/70', glow: 'shadow-[0_0_24px_rgba(52,211,153,.13)]', heading: 'text-emerald-200', node: 'border-emerald-300/30 bg-emerald-400/[.08]', dot: 'bg-emerald-300 text-slate-950' },
  { name: 'Violet', border: 'border-violet-400/70', glow: 'shadow-[0_0_24px_rgba(167,139,250,.13)]', heading: 'text-violet-200', node: 'border-violet-300/30 bg-violet-400/[.08]', dot: 'bg-violet-300 text-slate-950' },
  { name: 'Amber', border: 'border-amber-400/70', glow: 'shadow-[0_0_24px_rgba(251,191,36,.13)]', heading: 'text-amber-200', node: 'border-amber-300/30 bg-amber-400/[.08]', dot: 'bg-amber-300 text-slate-950' },
  { name: 'Rose', border: 'border-rose-400/70', glow: 'shadow-[0_0_24px_rgba(251,113,133,.13)]', heading: 'text-rose-200', node: 'border-rose-300/30 bg-rose-400/[.08]', dot: 'bg-rose-300 text-slate-950' },
  { name: 'Sky', border: 'border-sky-400/70', glow: 'shadow-[0_0_24px_rgba(56,189,248,.13)]', heading: 'text-sky-200', node: 'border-sky-300/30 bg-sky-400/[.08]', dot: 'bg-sky-300 text-slate-950' },
];

export default function FiveMarkConceptMap({ question, sections }) {
  const branches = useMemo(() => buildFiveMarkBranches(sections), [sections]);
  const pointCount = countFiveMarkMapPoints(branches);
  const [expanded, setExpanded] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!expanded) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => { if (event.key === 'Escape') setExpanded(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [expanded]);

  const content = (
    <div className="min-w-0 rounded-2xl border border-cyan-300/25 bg-[#061426] p-3 text-slate-100 sm:p-5">
      <div className="mx-auto max-w-5xl rounded-2xl border-2 border-cyan-300/80 bg-gradient-to-br from-[#102b45] via-[#10243b] to-[#14213d] px-4 py-5 text-center shadow-[0_0_34px_rgba(34,211,238,.2)] sm:px-8">
        <div className="mb-2 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-[.24em] text-cyan-200"><Network size={14}/> VTU · BCV755B · 5-MARK CONCEPT MAP</div>
        <h3 className="text-base font-extrabold leading-relaxed text-white sm:text-xl">{question}</h3>
        <p className="mt-2 text-[11px] font-semibold tracking-wide text-cyan-100/70">{branches.length} connected branches · {pointCount} mapped answer points</p>
      </div>
      <div className="flex justify-center py-2 text-cyan-200 md:hidden" aria-hidden="true"><ArrowDown size={25}/></div>
      <svg className="hidden h-9 w-full text-slate-500 md:block" viewBox="0 0 1000 36" preserveAspectRatio="none" aria-hidden="true">
        <path d="M500 0 V10 H250 V34 M500 10 H750 V34" fill="none" stroke="currentColor" strokeWidth="2"/>
        <path d="M244 27 L250 35 L256 27 M744 27 L750 35 L756 27" fill="none" stroke="currentColor" strokeWidth="2"/>
      </svg>
      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
        {branches.map((branch, index) => {
          const palette = PALETTES[index % PALETTES.length];
          let pointIndex = 0;
          return (
            <section key={branch.id} className={`relative min-w-0 rounded-2xl border-2 bg-[#091a2d] p-3 sm:p-4 before:absolute before:-top-4 before:left-1/2 before:h-4 before:w-px before:bg-slate-500/80 ${palette.border} ${palette.glow}`}>
              <header className={`rounded-xl border px-3 py-3 text-center ${palette.border} ${palette.node}`}>
                <div className={`text-[10px] font-black uppercase tracking-[.2em] opacity-80 ${palette.heading}`}>Branch {String(index + 1).padStart(2, '0')} · {palette.name}</div>
                <h4 className={`mt-1 text-sm font-extrabold leading-snug sm:text-base ${palette.heading}`}>{branch.title}</h4>
              </header>
              <div className="flex justify-center py-2 text-slate-400" aria-hidden="true"><ArrowDown size={18}/></div>
              <div className="space-y-1.5">
                {branch.items.map((item, itemIndex) => {
                  if (item.kind === 'subheading') return (
                    <div key={`${branch.id}-sub-${itemIndex}`} className={`mt-3 rounded-lg border px-3 py-2 text-xs font-extrabold uppercase tracking-wide ${palette.border} ${palette.heading}`}>{item.text}</div>
                  );
                  pointIndex += 1;
                  return (
                    <div key={`${branch.id}-item-${itemIndex}`}>
                      <div className={`flex items-start gap-2 rounded-xl border px-3 py-3 text-xs leading-relaxed text-slate-100 sm:text-sm ${palette.node}`}>
                        <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-black ${palette.dot}`}>{pointIndex}</span>
                        <span className="min-w-0 whitespace-pre-wrap">{item.text}</span>
                      </div>
                      {item.diagramId && <div className="mt-2 rounded-xl border border-white/10 bg-[#10243b] p-2"><DiagramFrame id={item.diagramId} caption={item.text}/></div>}
                      {itemIndex < branch.items.length - 1 && branch.items[itemIndex + 1]?.kind !== 'subheading' && <div className="flex justify-center py-1 text-slate-500" aria-hidden="true"><ArrowDown size={15}/></div>}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
      {!branches.length && <p className="rounded-xl border border-amber-400/40 p-4 text-sm text-amber-200">No diagrammatic answer content is available yet. The original review status and written answer data remain unchanged.</p>}
      <div className="mt-5 flex flex-wrap justify-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
        {PALETTES.map((palette) => <span key={palette.name} className={`rounded-full border px-2.5 py-1 ${palette.border} ${palette.heading}`}>{palette.name}</span>)}
      </div>
    </div>
  );

  return (
    <div className={expanded ? 'fixed inset-2 z-[100] flex flex-col rounded-2xl border border-cyan-300/30 bg-[#061426] p-2 shadow-2xl sm:inset-4 sm:p-4' : 'space-y-3'}>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-300/20 bg-[#0a1b2e] px-3 py-2.5 text-slate-100">
        <div><div className="text-sm font-extrabold text-cyan-100">Neon flowchart · complete 5-mark answer</div><div className="text-xs text-slate-400">{branches.length} branches · {pointCount} mapped points · original content retained</div></div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" onClick={() => setZoom((value) => Math.max(.7, +(value - .1).toFixed(2)))} className="rounded-lg border border-slate-600 bg-slate-800 px-2 py-2 text-slate-100 hover:border-cyan-300" aria-label="Zoom out"><ZoomOut size={15}/></button>
          <span className="min-w-10 text-center text-xs tabular-nums text-cyan-100">{Math.round(zoom * 100)}%</span>
          <button type="button" onClick={() => setZoom((value) => Math.min(1.5, +(value + .1).toFixed(2)))} className="rounded-lg border border-slate-600 bg-slate-800 px-2 py-2 text-slate-100 hover:border-cyan-300" aria-label="Zoom in"><ZoomIn size={15}/></button>
          <button type="button" onClick={() => setZoom(1)} className="rounded-lg border border-slate-600 bg-slate-800 px-2 py-2 text-slate-100 hover:border-cyan-300" aria-label="Reset zoom"><RotateCcw size={15}/></button>
          <button type="button" onClick={() => window.print()} className="rounded-lg border border-slate-600 bg-slate-800 px-2 py-2 text-slate-100 hover:border-cyan-300" aria-label="Print concept map"><Printer size={15}/></button>
          <button type="button" onClick={() => setExpanded((value) => !value)} className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-300/50 bg-cyan-300/10 px-3 py-2 text-xs font-bold text-cyan-100 hover:bg-cyan-300/20" aria-label={expanded ? 'Exit full-screen concept map' : 'Expand concept map'}>{expanded ? <Minimize2 size={15}/> : <Expand size={15}/>}<span>{expanded ? 'Exit' : 'Full screen'}</span></button>
        </div>
      </div>
      <div className={expanded ? 'min-h-0 flex-1 overflow-auto rounded-xl' : 'min-w-0 overflow-hidden rounded-xl'}>
        <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top center', width: zoom > 1 ? `${100 / zoom}%` : '100%' }}>{content}</div>
      </div>
      <div className="rounded-xl border border-emerald-300/25 bg-[#062b2a] p-4 text-sm text-emerald-50">
        <h5 className="mb-2 font-extrabold text-emerald-200">How to reproduce this in VTU exam</h5>
        <ol className="ml-5 list-decimal space-y-1.5 text-xs leading-relaxed text-emerald-50/80 sm:text-sm">
          <li>Put the exact question or main concept in the top box.</li>
          <li>Draw each coloured branch as a numbered major heading.</li>
          <li>Place every definition, type, feature, process, effect, advantage and control method under its matching heading.</li>
          <li>Connect the points with arrows to show sequence, classification or cause and effect.</li>
          <li>Use the written-answer mode to expand the keywords into complete exam sentences.</li>
        </ol>
      </div>
    </div>
  );
}

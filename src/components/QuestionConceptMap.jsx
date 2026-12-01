import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, Download, Expand, Minimize2, ZoomIn, ZoomOut, RotateCcw, Printer } from 'lucide-react';
import DiagramFrame from './DiagramFrame';
import { buildConceptBranches } from '../lib/conceptMap';

const BRANCH_STYLES = [
  { border: 'border-cyan-400/60', glow: 'shadow-[0_0_22px_rgba(34,211,238,.10)]', heading: 'text-cyan-300', node: 'border-cyan-400/25 bg-cyan-400/[.07]', dot: 'bg-cyan-300' },
  { border: 'border-emerald-400/60', glow: 'shadow-[0_0_22px_rgba(52,211,153,.10)]', heading: 'text-emerald-300', node: 'border-emerald-400/25 bg-emerald-400/[.07]', dot: 'bg-emerald-300' },
  { border: 'border-violet-400/60', glow: 'shadow-[0_0_22px_rgba(167,139,250,.10)]', heading: 'text-violet-300', node: 'border-violet-400/25 bg-violet-400/[.07]', dot: 'bg-violet-300' },
  { border: 'border-amber-400/60', glow: 'shadow-[0_0_22px_rgba(251,191,36,.10)]', heading: 'text-amber-300', node: 'border-amber-400/25 bg-amber-400/[.07]', dot: 'bg-amber-300' },
  { border: 'border-rose-400/60', glow: 'shadow-[0_0_22px_rgba(251,113,133,.10)]', heading: 'text-rose-300', node: 'border-rose-400/25 bg-rose-400/[.07]', dot: 'bg-rose-300' },
  { border: 'border-sky-400/60', glow: 'shadow-[0_0_22px_rgba(56,189,248,.10)]', heading: 'text-sky-300', node: 'border-sky-400/25 bg-sky-400/[.07]', dot: 'bg-sky-300' },
  { border: 'border-lime-400/60', glow: 'shadow-[0_0_22px_rgba(163,230,53,.10)]', heading: 'text-lime-300', node: 'border-lime-400/25 bg-lime-400/[.07]', dot: 'bg-lime-300' },
  { border: 'border-fuchsia-400/60', glow: 'shadow-[0_0_22px_rgba(232,121,249,.10)]', heading: 'text-fuchsia-300', node: 'border-fuchsia-400/25 bg-fuchsia-400/[.07]', dot: 'bg-fuchsia-300' },
];

const escapeXml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[char]));

function makeSvgExport(question, intro, branches) {
  const width = 1120;
  const gap = 28;
  const cardWidth = 532;
  const rows = [];
  for (let i = 0; i < branches.length; i += 2) {
    const pair = branches.slice(i, i + 2);
    const heights = pair.map((branch) => Math.max(170, 116 + branch.items.reduce((sum, item) => sum + Math.max(76, Math.ceil(String(item.text || '').length / 58) * 25 + 26), 0)));
    rows.push({ pair, heights, height: Math.max(...heights) });
  }
  const introHeight = intro ? Math.max(34, Math.ceil(intro.length / 125) * 20 + 8) : 0;
  let y = 190 + introHeight;
  const cards = [];
  rows.forEach((row, rowIndex) => {
    row.pair.forEach((branch, column) => {
      const x = 28 + column * (cardWidth + gap);
      const h = row.heights[column];
      const color = ['#22d3ee', '#34d399', '#a78bfa', '#fbbf24', '#fb7185', '#38bdf8', '#a3e635', '#e879f9'][((rowIndex * 2) + column) % 8];
      const points = branch.items.map((item, index) => `<div style="margin:7px 0;padding:9px 11px;border:1px solid ${color}55;border-radius:10px;background:#10243b;color:#e8f1fb;font:15px/1.45 Arial,sans-serif"><b style="color:${color}">${index + 1}.</b> ${escapeXml(item.text)}</div>`).join('');
      cards.push(`<rect x="${x}" y="${y}" width="${cardWidth}" height="${h}" rx="18" fill="#0b1b2e" stroke="${color}" stroke-width="2"/><foreignObject x="${x + 16}" y="${y + 14}" width="${cardWidth - 32}" height="${h - 28}"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#f8fafc;font-family:Arial,sans-serif"><h2 style="margin:0 0 10px;color:${color};font-size:19px">${escapeXml(branch.title)}</h2>${points}</div></foreignObject>`);
    });
    y += row.height + 44;
  });
  const height = y + 30;
  const connectorLines = rows.map((row, index) => {
    const rowY = 190 + introHeight + rows.slice(0, index).reduce((sum, item) => sum + item.height + 44, 0);
    return `<path d="M560 ${index === 0 ? 126 : rowY - 28} V${rowY - 10} M294 ${rowY - 10} H826 M294 ${rowY - 10} V${rowY} M826 ${rowY - 10} V${rowY}" fill="none" stroke="#64748b" stroke-width="2.5" marker-end="url(#arrow)"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xhtml="http://www.w3.org/1999/xhtml" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><title>VTU concept map: ${escapeXml(question)}</title><desc>Complete diagrammatic answer with ${branches.length} branches and ${branches.reduce((sum, branch) => sum + branch.items.length, 0)} supporting points.</desc><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#94a3b8" stroke-width="1.5"/></marker></defs><rect width="100%" height="100%" fill="#061426"/><rect x="150" y="22" width="820" height="104" rx="20" fill="#10243b" stroke="#67e8f9" stroke-width="2.5"/><text x="560" y="62" fill="#67e8f9" text-anchor="middle" font-family="Arial" font-size="14" font-weight="700">VTU · BCV755B · DIAGRAMMATIC ANSWER</text><foreignObject x="175" y="72" width="770" height="48"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#fff;text-align:center;font:bold 17px/1.35 Arial,sans-serif">${escapeXml(question)}</div></foreignObject>${intro ? `<foreignObject x="60" y="132" width="1000" height="${introHeight}"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#cbd5e1;text-align:center;font:12px/1.5 Arial,sans-serif">${escapeXml(intro)}</div></foreignObject>` : ''}${connectorLines}${cards.join('')}</svg>`;
}

export default function QuestionConceptMap({ question, intro, sections, sourceElementId }) {
  const [sourceSections, setSourceSections] = useState([]);
  useEffect(() => {
    if (!sourceElementId) return;
    const root = document.getElementById(sourceElementId);
    if (!root) return;
    const extracted = [...root.querySelectorAll('.card')].map((card, index) => {
      const heading = card.querySelector('h2, h3, h4');
      const points = [...card.querySelectorAll('li, p')]
        .map((node) => node.innerText?.trim())
        .filter((value) => value && value.length > 12);
      return {
        id: `page-section-${index + 1}`,
        title: heading?.innerText?.trim() || `Answer section ${index + 1}`,
        points,
      };
    }).filter((section) => section.points.length);
    setSourceSections(extracted);
  }, [sourceElementId]);
  const mapSections = sections?.length ? sections : sourceSections;
  const branches = useMemo(() => buildConceptBranches(mapSections), [mapSections]);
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

  const downloadSvg = () => {
    const svg = makeSvgExport(question, intro, branches);
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `cnr-concept-map-${question.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 48)}.svg`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const mapContent = (
    <div aria-label="Question-specific concept map with all answer sections and supporting points" className="min-w-0 rounded-2xl border border-cyan-300/20 bg-[#061426] p-3 text-slate-100 sm:p-5">
      <div className="mx-auto max-w-4xl rounded-2xl border-2 border-cyan-300/70 bg-[#10243b] px-4 py-4 text-center shadow-[0_0_28px_rgba(34,211,238,.14)] sm:px-7">
        <div className="mb-2 text-[10px] font-black uppercase tracking-[.22em] text-cyan-300">Core concept · BCV755B</div>
        <h4 className="text-base font-extrabold leading-relaxed text-white sm:text-lg">{question}</h4>
        {intro && <p className="mx-auto mt-3 max-w-3xl text-xs leading-6 text-slate-300 sm:text-sm">{intro}</p>}
      </div>
      <div className="flex justify-center py-2 text-cyan-300 md:hidden" aria-hidden="true"><ArrowDown size={24}/></div>
      <svg className="hidden h-8 w-full text-slate-500 md:block" viewBox="0 0 1000 32" preserveAspectRatio="none" aria-hidden="true"><path d="M500 0 V10 H250 V30 M500 10 H750 V30" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M244 24 L250 31 L256 24 M744 24 L750 31 L756 24" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
        {branches.map((branch, index) => {
          const style = BRANCH_STYLES[index % BRANCH_STYLES.length];
          return (
            <section key={branch.id} className={`relative min-w-0 rounded-2xl border-2 bg-[#0a1b2e] p-3 before:absolute before:-top-4 before:left-1/2 before:h-4 before:w-px before:bg-slate-500/80 ${style.border} ${style.glow}`}>
              <div className={`mb-3 rounded-xl border px-3 py-3 text-center ${style.border} ${style.node}`}>
                <div className={`text-[10px] font-black uppercase tracking-[.18em] opacity-80 ${style.heading}`}>Branch {String(index + 1).padStart(2, '0')}</div>
                <h5 className={`mt-1 text-sm font-extrabold leading-snug sm:text-base ${style.heading}`}>{branch.title}</h5>
              </div>
              <div className="flex justify-center pb-2 text-slate-400" aria-hidden="true"><ArrowDown size={18}/></div>
              <div className="space-y-1">
                {branch.items.map((item, itemIndex) => (
                  <div key={`${branch.id}-${itemIndex}`}>
                    <div className={`rounded-xl border px-3 py-3 text-xs leading-relaxed text-slate-100 sm:text-sm ${style.node}`}>
                      <span className={`mr-2 inline-grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-black text-[#061426] ${style.dot}`}>{itemIndex + 1}</span>
                      {item.text}
                    </div>
                    {item.diagramId && <div className="rounded-xl bg-[#10243b] p-2"><DiagramFrame id={item.diagramId} caption={item.text}/></div>}
                    {itemIndex < branch.items.length - 1 && <div className="flex justify-center py-1 text-slate-400" aria-hidden="true"><ArrowDown size={16}/></div>}
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      {!branches.length && <p className="rounded-xl border border-amber-400/40 p-4 text-sm text-amber-200">No answer sections are available to map for this question. The written answer remains available above.</p>}
      <div className="mt-4 flex flex-wrap justify-center gap-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        <span className="text-cyan-300">● Core concept</span><span className="text-emerald-300">● Branches</span><span className="text-violet-300">● Supporting points</span><span className="text-amber-300">● Examples / methods</span>
      </div>
    </div>
  );

  return (
    <div className={expanded ? 'fixed inset-2 z-[100] flex flex-col rounded-2xl border border-cyan-300/30 bg-[#061426] p-2 shadow-2xl sm:inset-4 sm:p-4' : 'space-y-3'}>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-sunk px-3 py-2">
        <div><div className="text-sm font-extrabold text-ink">Complete answer concept map</div><div className="text-xs text-mute">{branches.length} answer branches · {branches.reduce((sum, branch) => sum + branch.items.length, 0)} mapped content points</div></div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" onClick={() => setZoom((value) => Math.max(.75, +(value - .15).toFixed(2)))} className="btn-secondary !px-2 !py-2" aria-label="Zoom out"><ZoomOut size={15}/></button>
          <span className="min-w-10 text-center text-xs tabular-nums text-mute">{Math.round(zoom * 100)}%</span>
          <button type="button" onClick={() => setZoom((value) => Math.min(1.6, +(value + .15).toFixed(2)))} className="btn-secondary !px-2 !py-2" aria-label="Zoom in"><ZoomIn size={15}/></button>
          <button type="button" onClick={() => setZoom(1)} className="btn-secondary !px-2 !py-2" aria-label="Reset zoom"><RotateCcw size={15}/></button>
          <button type="button" onClick={downloadSvg} className="btn-secondary !px-2 !py-2" aria-label="Download concept map as SVG"><Download size={15}/><span className="hidden sm:inline">SVG</span></button>
          <button type="button" onClick={() => window.print()} className="btn-secondary !px-2 !py-2" aria-label="Print page with concept map"><Printer size={15}/></button>
          <button type="button" onClick={() => setExpanded((value) => !value)} className="btn-primary !px-2 !py-2" aria-label={expanded ? 'Exit full-screen concept map' : 'Expand concept map'}>{expanded ? <Minimize2 size={15}/> : <Expand size={15}/>}<span className="hidden sm:inline">{expanded ? 'Exit' : 'Full screen'}</span></button>
        </div>
      </div>
      <div className={expanded ? 'min-h-0 flex-1 overflow-auto rounded-xl' : 'min-w-0 overflow-x-hidden rounded-xl'}>
        <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top center', width: zoom > 1 ? `${100 / zoom}%` : '100%' }}>
          {mapContent}
        </div>
      </div>
      <section className="rounded-xl border border-emerald-400/25 bg-emerald-400/[.06] p-4 text-sm text-ink">
        <h5 className="mb-2 font-extrabold text-emerald-700 dark:text-emerald-300">How to Draw in VTU Exam</h5>
        <ol className="ml-5 list-decimal space-y-1.5 text-xs leading-relaxed text-mute sm:text-sm">
          <li>Write the main question or core concept in the top box.</li>
          <li>Draw one branch for each numbered heading shown in the concept map.</li>
          <li>Place the supporting points, classifications, processes, effects, examples and methods under the correct branch.</li>
          <li>Use arrows to show the order, cause-and-effect relationship or connection between the points.</li>
          <li>Keep technical terms and essential labels; use the complete written answer to expand each point for the required marks.</li>
        </ol>
      </section>
    </div>
  );
}

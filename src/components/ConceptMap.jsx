import { useMemo, useRef } from 'react';
import { Download } from 'lucide-react';
import './ConceptMap.css';

const PALETTE = [
  { stroke: '#22d3ee', fill: '#083344', glow: '#22d3ee' },
  { stroke: '#a78bfa', fill: '#2e1065', glow: '#a78bfa' },
  { stroke: '#34d399', fill: '#064e3b', glow: '#34d399' },
  { stroke: '#fbbf24', fill: '#78350f', glow: '#fbbf24' },
];

function wrapWords(value, limit) {
  const words = String(value || '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  words.forEach((word) => {
    if (!line) line = word;
    else if ((line + ' ' + word).length <= limit) line += ' ' + word;
    else { lines.push(line); line = word; }
  });
  if (line) lines.push(line);
  return lines.length ? lines : [''];
}

export function buildConceptBranches(answer) {
  let groups = (answer.sections || []).map((section) => ({
    heading: section.heading,
    points: [...(section.points || [])],
  })).filter((section) => section.points.length);

  while (groups.length > 4) {
    let index = 0;
    let smallest = Infinity;
    for (let i = 0; i < groups.length - 1; i += 1) {
      const size = groups[i].points.length + groups[i + 1].points.length;
      if (size < smallest) { smallest = size; index = i; }
    }
    const left = groups[index];
    const right = groups[index + 1];
    groups.splice(index, 2, {
      heading: left.heading + ' · ' + right.heading,
      points: [...left.points, ...right.points],
    });
  }

  while (groups.length < 3) {
    const index = groups.reduce((best, group, i, all) =>
      group.points.length > all[best].points.length ? i : best, 0);
    const target = groups[index];
    if (target.points.length < 2) break;
    const middle = Math.ceil(target.points.length / 2);
    groups.splice(index, 1,
      { heading: target.heading + ' — Part 1', points: target.points.slice(0, middle) },
      { heading: target.heading + ' — Part 2', points: target.points.slice(middle) },
    );
  }
  return groups.slice(0, 4);
}

function makeModel(answer) {
  const branches = buildConceptBranches(answer);
  const columns = branches.length;
  const width = 1280;
  const cardWidth = columns === 3 ? 360 : 292;
  const gap = columns === 3 ? 50 : 18;
  const total = columns * cardWidth + (columns - 1) * gap;
  const startX = (width - total) / 2;
  const titleLines = wrapWords(answer.wording, 88);
  const introLines = wrapWords(answer.intro, 126);
  const rootY = 24;
  const rootHeight = Math.max(150, 58 + titleLines.length * 20 + 8 + introLines.length * 16 + 16);
  const cardY = rootY + rootHeight + 84;
  const bodyLimit = columns === 3 ? 47 : 37;
  const cards = branches.map((branch, index) => {
    const x = startX + index * (cardWidth + gap);
    const lines = branch.points.flatMap((point) => wrapWords(point, bodyLimit));
    const height = 74 + lines.length * 18 + branch.points.length * 7;
    return { ...branch, index, x, y: cardY, width: cardWidth, height, linesByPoint: branch.points.map((point) => wrapWords(point, bodyLimit)) };
  });
  const cardsBottom = Math.max(...cards.map((card) => card.y + card.height));
  const conclusionLines = wrapWords(answer.conclusion || 'Apply the concepts through sustainable planning and regular monitoring.', 94);
  const conclusionY = cardsBottom + 72;
  const conclusionHeight = 48 + conclusionLines.length * 17;
  return { answer, branches, cards, width, height: conclusionY + conclusionHeight + 40, rootY, rootHeight, cardY, conclusionY, conclusionHeight, titleLines, introLines, conclusionLines };
}

function textLines(lines, x, y, lineHeight, className, extra = {}) {
  return <text x={x} y={y} className={className} {...extra}>
    {lines.map((line, index) => <tspan key={index} x={x} dy={index === 0 ? 0 : lineHeight}>{line}</tspan>)}
  </text>;
}

function DiagramSvg({ model, svgRef }) {
  const { answer, cards, width, height, rootY, rootHeight, conclusionY, conclusionHeight, titleLines, introLines, conclusionLines } = model;
  const rootX = width / 2;
  const rootWidth = 900;
  const rootLeft = rootX - rootWidth / 2;
  const conclusionWidth = 760;
  const conclusionLeft = rootX - conclusionWidth / 2;
  const railY = rootY + rootHeight + 38;
  const cardCenters = cards.map((card) => card.x + card.width / 2);
  const cardBottom = Math.max(...cards.map((card) => card.y + card.height));
  const branchColours = cards.map((card) => PALETTE[card.index % PALETTE.length]);

  return <svg ref={svgRef} className="cnr-concept-svg" width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby={`map-title-${answer.id}`} xmlns="http://www.w3.org/2000/svg">
    <title id={`map-title-${answer.id}`}>{answer.question} — {answer.wording} — concept map</title>
    <defs>
      <style>{`.cnr-map-watermark{font:700 13px Arial,sans-serif;letter-spacing:2px;fill:#64748b}.cnr-map-question{font:900 15px Arial,sans-serif;letter-spacing:2px;fill:#67e8f9}.cnr-map-root-title{font:800 19px Arial,sans-serif;fill:#f8fafc}.cnr-map-intro{font:500 12px Arial,sans-serif;fill:#cbd5e1}.cnr-map-branch-title{font:850 16px Arial,sans-serif;fill:#f8fafc}.cnr-map-point{font:500 12px Arial,sans-serif;fill:#e2e8f0}.cnr-map-conclusion-title{font:900 13px Arial,sans-serif;letter-spacing:2px;fill:#6ee7b7}.cnr-map-conclusion{font:600 12px Arial,sans-serif;fill:#ecfdf5}`}</style>
      <linearGradient id={`map-bg-${answer.id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#071326"/><stop offset="100%" stopColor="#101b35"/></linearGradient>
      {branchColours.map((colour, index) => <filter key={index} id={`map-glow-${answer.id}-${index}`} x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="5" result="blur"/><feComposite in="SourceGraphic" in2="blur" operator="over"/></filter>)}
      <marker id={`map-arrow-${answer.id}`} markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#94a3b8"/></marker>
    </defs>
    <rect width={width} height={height} rx="26" fill={`url(#map-bg-${answer.id})`}/>
    <text x={width - 34} y="38" textAnchor="end" className="cnr-map-watermark">CNR · VTU 2022 SCHEME · 10 MARKS</text>
    <rect x={rootLeft} y={rootY} width={rootWidth} height={rootHeight} rx="22" fill="#111f3d" stroke="#e2e8f0" strokeWidth="2"/>
    <text x={rootX} y={rootY + 31} textAnchor="middle" className="cnr-map-question">{answer.question} · CORE CONCEPT</text>
    {textLines(titleLines, rootX, rootY + 58, 20, 'cnr-map-root-title', { textAnchor: 'middle' })}
    {textLines(introLines, rootX, rootY + 58 + titleLines.length * 20 + 8, 16, 'cnr-map-intro', { textAnchor: 'middle' })}
    <path d={`M ${rootX} ${rootY + rootHeight} V ${railY}`} stroke="#94a3b8" strokeWidth="2.4" fill="none"/>
    <path d={`M ${Math.min(...cardCenters)} ${railY} H ${Math.max(...cardCenters)}`} stroke="#94a3b8" strokeWidth="2.4" fill="none"/>
    {cards.map((card, index) => {
      const colour = branchColours[index];
      const center = card.x + card.width / 2;
      const headingLines = wrapWords(card.heading, columnsFor(card.width));
      let cursor = card.y + 74;
      return <g key={index}>
        <path d={`M ${center} ${railY} V ${card.y}`} stroke={colour.stroke} strokeWidth="2.5" fill="none" markerEnd={`url(#map-arrow-${answer.id})`}/>
        <rect x={card.x} y={card.y} width={card.width} height={card.height} rx="18" fill={colour.fill} fillOpacity=".72" stroke={colour.stroke} strokeWidth="2.2" filter={`url(#map-glow-${answer.id}-${index})`}/>
        <rect x={card.x + 1} y={card.y + 1} width={card.width - 2} height="48" rx="16" fill={colour.stroke} fillOpacity=".16"/>
        {textLines(headingLines.slice(0, 2), center, card.y + 30, 19, 'cnr-map-branch-title', { textAnchor: 'middle' })}
        {card.linesByPoint.map((lines, pointIndex) => {
          const y = cursor;
          cursor += lines.length * 17 + 7;
          return <g key={pointIndex}>
            <circle cx={card.x + 19} cy={y - 4} r="3.5" fill={colour.stroke}/>
            {textLines(lines, card.x + 31, y, 17, 'cnr-map-point')}
          </g>;
        })}
      </g>;
    })}
    {cards.map((card, index) => <path key={index} d={`M ${card.x + card.width / 2} ${card.y + card.height} V ${cardBottom + 28}`} stroke={branchColours[index].stroke} strokeWidth="2" fill="none" opacity=".85"/>)}
    <path d={`M ${Math.min(...cardCenters)} ${cardBottom + 28} H ${Math.max(...cardCenters)} M ${rootX} ${cardBottom + 28} V ${conclusionY}`} stroke="#94a3b8" strokeWidth="2.2" fill="none" markerEnd={`url(#map-arrow-${answer.id})`}/>
    <rect x={conclusionLeft} y={conclusionY} width={conclusionWidth} height={conclusionHeight} rx="18" fill="#102b2a" stroke="#34d399" strokeWidth="2"/>
    <text x={rootX} y={conclusionY + 29} textAnchor="middle" className="cnr-map-conclusion-title">FINAL TAKEAWAY</text>
    {textLines(conclusionLines, rootX, conclusionY + 52, 17, 'cnr-map-conclusion', { textAnchor: 'middle' })}
  </svg>;
}

function columnsFor(width) { return width >= 350 ? 48 : 37; }

export default function ConceptMap({ answer, standalone = false }) {
  const svgRef = useRef(null);
  const model = useMemo(() => makeModel(answer), [answer]);
  const download = () => {
    if (!svgRef.current) return;
    const clone = svgRef.current.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    const source = new XMLSerializer().serializeToString(clone);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CNR-June-July-2026-${answer.id}-concept-map.svg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return <figure className={`cnr-concept-map ${standalone ? 'is-standalone' : ''}`}>
    <div className="cnr-concept-toolbar">
      <div><span>DIAGRAMMATIC ANSWER</span><strong>{answer.question} · {model.branches.length} concept branches</strong></div>
      <button type="button" onClick={download}><Download size={15}/> Download SVG</button>
    </div>
    <div className="cnr-concept-canvas"><DiagramSvg model={model} svgRef={svgRef}/></div>
    <figcaption>Read from the core concept through each coloured branch to the final takeaway. All branch points are drawn from the complete answer sections.</figcaption>
  </figure>;
}

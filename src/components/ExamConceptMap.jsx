import React from 'react';
import './ExamConceptMap.css';

const COLORS = ['cyan', 'violet', 'emerald', 'amber'];

function splitPoints(points, count) {
  const size = Math.ceil(points.length / count);
  return Array.from({ length: count }, (_, index) => points.slice(index * size, (index + 1) * size)).filter(group => group.length);
}

function makeBranches(answer) {
  const sections = answer.sections || [];
  if (sections.length >= 3 && sections.length <= 4) {
    return sections.map((section, index) => ({
      title: section.heading,
      items: section.points,
      color: COLORS[index % COLORS.length],
    }));
  }

  if (sections.length > 4) {
    return Array.from({ length: 4 }, (_, index) => {
      const grouped = sections.filter((_, sectionIndex) => sectionIndex % 4 === index);
      return {
        title: grouped.map(section => section.heading).join(' · '),
        items: grouped.flatMap(section => section.points.map(point => grouped.length > 1 ? `${section.heading}: ${point}` : point)),
        color: COLORS[index],
      };
    }).filter(branch => branch.items.length);
  }

  const source = sections[0] || { heading: 'Key points', points: [] };
  if (sections.length === 2) {
    return sections.flatMap((section, index) => splitPoints(section.points, 2).map((items, part) => ({
      title: splitPoints(section.points, 2).length > 1 ? `${section.heading} — Part ${part + 1}` : section.heading,
      items,
      color: COLORS[(index * 2 + part) % COLORS.length],
    })));
  }

  return splitPoints(source.points, 4).map((items, index) => ({
    title: `${source.heading} — Part ${index + 1}`,
    items,
    color: COLORS[index],
  }));
}

export default function ExamConceptMap({ answer }) {
  const branches = makeBranches(answer);
  return (
    <section className="exam-concept-map" aria-label={`Diagrammatic concept map for ${answer.question}`}>
      <div className="ecm-heading">
        <span className="ecm-eyebrow">VTU EXAM REVISION · CONCEPT MAP</span>
        <span className="ecm-mark">{answer.marks} MARKS</span>
      </div>
      <div className="ecm-core">
        <span>{answer.question} · CORE CONCEPT</span>
        <h4>{answer.wording}</h4>
        <p>{answer.intro}</p>
      </div>
      <div className={`ecm-branches ecm-count-${branches.length}`}>
        {branches.map((branch, index) => (
          <article className={`ecm-branch ecm-${branch.color}`} key={branch.title}>
            <div className="ecm-branch-head">
              <span className="ecm-index">{String(index + 1).padStart(2, '0')}</span>
              <h5>{branch.title}</h5>
            </div>
            <div className="ecm-branch-points">
              {branch.items.map((point, pointIndex) => (
                <div className="ecm-point" key={pointIndex}>
                  <span className="ecm-dot" aria-hidden="true" />
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
      <p className="ecm-study-note">Study path: understand the core concept → recall each coloured branch → reproduce the key points with labelled arrows in the examination.</p>
    </section>
  );
}

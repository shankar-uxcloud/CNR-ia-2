function splitPoints(points) {
  if (points.length < 2) return [points];
  const middle = Math.ceil(points.length / 2);
  return [points.slice(0, middle), points.slice(middle)].filter((group) => group.length);
}

export function prepareConceptMapSections(answer) {
  const sections = (answer.sections || []).map((section, index) => ({
    id: `${answer.id}-branch-${index + 1}`,
    title: section.heading,
    points: [...(section.points || [])],
  })).filter((section) => section.points.length);

  if (sections.length === 2) {
    return sections.flatMap((section, index) => splitPoints(section.points).map((points, part) => ({
      id: `${section.id}-part-${part + 1}`,
      title: `${section.title} — Part ${part + 1}`,
      points,
    })));
  }

  if (sections.length > 4) {
    return Array.from({ length: 4 }, (_, index) => {
      const grouped = sections.filter((_, sectionIndex) => sectionIndex % 4 === index);
      return {
        id: `${answer.id}-branch-${index + 1}`,
        title: grouped.map((section) => section.title).join(' · '),
        points: grouped.flatMap((section) => section.points),
      };
    }).filter((section) => section.points.length);
  }

  if (sections.length === 1 && sections[0].points.length >= 3) {
    const points = sections[0].points;
    const count = Math.min(4, points.length);
    const size = Math.ceil(points.length / count);
    return Array.from({ length: count }, (_, index) => ({
      id: `${sections[0].id}-part-${index + 1}`,
      title: `${sections[0].title} — Part ${index + 1}`,
      points: points.slice(index * size, (index + 1) * size),
    })).filter((section) => section.points.length);
  }

  return sections;
}

const clean = (value) => String(value ?? '').replace(/\*\*/g, '').trim();

export function flattenFiveMarkBlocks(blocks = []) {
  return blocks.flatMap((block) => {
    if (!block) return [];
    switch (block.type) {
      case 'p':
        return clean(block.text) ? [{ kind: 'point', text: clean(block.text) }] : [];
      case 'list':
        return (block.items || []).map((item) => clean(item)).filter(Boolean)
          .map((text) => ({ kind: 'point', text }));
      case 'table': {
        const heading = (block.head || []).map(clean).filter(Boolean).join(' · ');
        return (block.rows || []).map((row) => [heading, ...(row || []).map(clean)].filter(Boolean).join(' — '))
          .filter(Boolean).map((text) => ({ kind: 'point', text }));
      }
      case 'eq':
        return [{ kind: 'point', text: [clean(block.title), ...(block.lines || []).map(clean)].filter(Boolean).join(' · ') }]
          .filter((item) => item.text);
      case 'diagram':
        return [{ kind: 'diagram', text: clean(block.caption) || 'Refer to the labelled academic diagram.', diagramId: block.id }];
      case 'note':
        return [{ kind: 'note', text: [clean(block.title), clean(block.text)].filter(Boolean).join(': ') }]
          .filter((item) => item.text);
      case 'key':
        return [{ kind: 'key', text: [clean(block.title), clean(block.text)].filter(Boolean).join(': ') }]
          .filter((item) => item.text);
      default: {
        const text = clean(block.text || block.caption || block.title || '');
        return text ? [{ kind: 'point', text }] : [];
      }
    }
  });
}

export function buildFiveMarkBranches(sections = []) {
  return sections.map((section, index) => {
    const items = flattenFiveMarkBlocks(section.blocks || []);
    if (!items.length && Array.isArray(section.points)) {
      items.push(...section.points.map((point) => ({ kind: 'point', text: clean(point) })).filter((item) => item.text));
    }
    (section.subsections || []).forEach((subsection) => {
      const subsectionItems = flattenFiveMarkBlocks(subsection.blocks || []);
      if (subsectionItems.length) {
        items.push({ kind: 'subheading', text: clean(subsection.title) || 'Related points' }, ...subsectionItems);
      }
    });
    return {
      id: section.id || `section-${index + 1}`,
      title: clean(section.title) || `Key concept ${index + 1}`,
      items,
    };
  }).filter((branch) => branch.items.some((item) => item.kind !== 'subheading'));
}

export function countFiveMarkMapPoints(branches = []) {
  return branches.reduce((total, branch) => total + branch.items.filter((item) => item.kind !== 'subheading').length, 0);
}

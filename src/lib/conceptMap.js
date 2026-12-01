const clean = (value) => String(value ?? '').split('**').join('').trim();

export function flattenAnswerBlocks(blocks = []) {
  return blocks.flatMap((block) => {
    if (!block) return [];
    if (block.type === 'p') return clean(block.text) ? [{ text: clean(block.text) }] : [];
    if (block.type === 'list') return (block.items || []).map((text) => ({ text: clean(text) })).filter((item) => item.text);
    if (block.type === 'table') {
      const head = (block.head || []).join(' · ');
      return (block.rows || []).map((row) => ({ text: [head, ...(row || [])].filter(Boolean).join(' — ') })).filter((item) => item.text);
    }
    if (block.type === 'eq') return [{ text: [block.title, ...(block.lines || [])].filter(Boolean).join(' — ') }];
    if (block.type === 'diagram') return [{ text: block.caption || 'Refer to the labelled academic diagram.', diagramId: block.id }];
    if (block.type === 'note' || block.type === 'key') return [{ text: [block.title, block.text].filter(Boolean).map(clean).join(': ') }];
    return [];
  });
}

export function buildConceptBranches(sections = []) {
  return sections.map((section, index) => {
    const items = flattenAnswerBlocks(section.blocks || []);
    if (!items.length && Array.isArray(section.points)) {
      items.push(...section.points.map((point) => ({ text: clean(Array.isArray(point) ? point.filter(Boolean).join(' — ') : point) })).filter((item) => item.text));
    }
    return {
      id: section.id || `branch-${index + 1}`,
      title: clean(section.title) || `Key concept ${index + 1}`,
      items,
    };
  }).filter((branch) => branch.items.length);
}

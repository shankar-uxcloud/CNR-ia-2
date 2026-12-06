import { FIVE_MARK_PAPER_BANK } from './fiveMarkPaperBank.js';

const MODULES = {
  1: 'Land and Soil Resources',
  2: 'Water Resources',
  3: 'Air Resources and Air Pollution',
  4: 'Biodiversity and Conservation',
  5: 'Global Warming and Environmental Impact Assessment (EIA)',
};

const clean = (value = '') => String(value)
  .replace(/\\*\\*/g, '')
  .replace(/\\`/g, '')
  .replace(/\\s+/g, ' ')
  .trim();

function blockLines(block) {
  if (!block) return [];
  if (block.type === 'list') return (block.items || []).map(clean).filter(Boolean);
  if (block.type === 'table') {
    const headers = block.head || [];
    return (block.rows || []).map((row) => row.map((cell, index) =>
      (headers[index] ? clean(headers[index]) + ': ' : '') + clean(cell)
    ).join('; ')).filter(Boolean);
  }
  if (block.type === 'diagram') return [];
  if (block.type === 'note' || block.type === 'p' || block.type === 'paragraph') {
    const text = clean(block.text || block.caption);
    return text ? text.match(/[^.!?]+[.!?]?(?:\\s|$)/g)?.map((line) => line.trim()).filter(Boolean) || [text] : [];
  }
  return [clean(block.text || block.caption)].filter(Boolean);
}

function categoryFor(title = '') {
  const value = title.toLowerCase();
  if (/intro|definition|meaning|background|overview/.test(value)) return 'Introduction Lines';
  if (/technical|scientific|mechanism|principle|process|working|composition/.test(value)) return 'Technical Details';
  if (/cause|source|factor|reason|driver/.test(value)) return 'Causes and Contributing Factors';
  if (/effect|impact|threat|consequence|problem/.test(value)) return 'Effects and Consequences';
  if (/advantage|benefit|value|importance|significance|role/.test(value)) return /advantage/.test(value) ? 'Advantages' : 'Importance and Significance';
  if (/application|use|practice/.test(value)) return 'Applications';
  if (/example|case|india/.test(value)) return 'Examples';
  if (/control|prevent|mitigat|measure|conserv|management|strategy|solution|restor/.test(value)) return 'Conservation and Management Measures';
  if (/conclusion|summary/.test(value)) return 'Conclusion Lines';
  return 'Explanation Lines';
}

function extractSections(item) {
  return (item.answer || []).map((section) => {
    const blocks = (section.blocks || []).flatMap(blockLines);
    const nested = (section.subsections || []).flatMap((sub) => (sub.blocks || []).flatMap(blockLines));
    return { title: clean(section.title), category: categoryFor(section.title), lines: [...blocks, ...nested] };
  }).filter((section) => section.lines.length);
}

const uniqueLines = (sections) => {
  const seen = new Set();
  return sections.flatMap((section) => section.lines.map((text) => ({
    id: section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + text.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 48),
    category: section.category,
    sourceSection: section.title,
    text,
  }))).filter((line) => {
    const key = line.text.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

export const ANSWER_LINE_FILLERS = FIVE_MARK_PAPER_BANK.map((item) => {
  const sections = extractSections(item);
  const lines = uniqueLines(sections);
  const support = item.sourceSupportStatus || 'not-audited';
  const sourceTitle = item.source?.title || 'Source record not identified';
  const paragraphs = [];
  for (let index = 0; index < lines.length; index += 4) {
    const group = lines.slice(index, index + 4);
    if (group.length) paragraphs.push(group.map((line) => line.text).join(' '));
  }
  return {
    id: item.id,
    question: item.question,
    questionRef: item.sourceQuestionId || null,
    module: Number(item.module),
    moduleTitle: MODULES[Number(item.module)] || 'Module not mapped',
    targetMarks: Number(item.targetMarks || item.marks || 5),
    originalMarks: Number.isFinite(item.originalMarks) ? item.originalMarks : null,
    sourceTitle,
    sourceCategory: item.source?.category || 'unclassified',
    sourceFile: item.source?.file || null,
    sourceVerificationStatus: item.sourceVerificationStatus || 'not-recorded',
    sourceSupportStatus: support,
    notesPageRefs: item.notesPageRefs || [],
    reviewStatus: item.reviewStatus || 'not-started',
    reviewReason: item.reviewReason || null,
    repeatGroup: item.repeatGroup || null,
    topicTags: item.topicTags || [],
    diagramRefs: item.diagramRefs || [],
    corePoints: lines.slice(0, 4),
    lines,
    categories: sections.map((section) => ({
      id: section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: section.category,
      sourceTitle: section.title,
      lines: lines.filter((line) => line.sourceSection === section.title),
    })).filter((category) => category.lines.length),
    paragraphs: paragraphs.slice(0, 3),
    contentStatus: lines.length >= 8 ? 'source-content-available' : lines.length ? 'limited-source-content' : 'content-unavailable',
    isSupplementary: item.source?.category === 'supplementary-model-paper',
  };
});

export const ANSWER_LINE_MODULES = Object.entries(MODULES).map(([number, title]) => ({
  number: Number(number), title,
  count: ANSWER_LINE_FILLERS.filter((item) => item.module === Number(number)).length,
}));

export function getAnswerLineExpansion(item, marks = 5) {
  if (!item || ![2, 5, 10].includes(Number(marks))) return { lines: [], categories: [], paragraphs: [], status: 'unavailable' };
  const limit = Number(marks) === 2 ? 2 : Number(marks) === 5 ? 8 : 20;
  const selected = item.lines.slice(0, limit);
  const allowed = new Set(selected.map((line) => line.id));
  const categories = item.categories.map((category) => ({
    ...category, lines: category.lines.filter((line) => allowed.has(line.id)),
  })).filter((category) => category.lines.length);
  const paragraphs = [];
  for (let index = 0; index < selected.length; index += 4) {
    const group = selected.slice(index, index + 4);
    if (group.length) paragraphs.push(group.map((line) => line.text).join(' '));
  }
  return {
    lines: selected,
    categories,
    paragraphs: paragraphs.slice(0, 3),
    status: selected.length >= limit ? 'available' : selected.length ? 'limited' : 'unavailable',
  };
}

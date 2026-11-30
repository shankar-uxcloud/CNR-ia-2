import { DRIVE_RESOURCES } from '../../resourceCatalog.js';

const byId = (id) => DRIVE_RESOURCES.find((resource) => resource.id === id) || null;

export const IA2_SOURCE_CATALOG = {
  module3: {
    module: 3,
    label: 'Module 3 — Air and Air Pollution',
    viewerPages: '27–28 (control equipment); 30–31 (ozone depletion)',
    fullNotesViewerPages: '23–31',
    pdf: byId('cnr-m3-notes-main'),
    alternatePdf: byId('cnr-m3-notes-pdf'),
    presentation: byId('cnr-m3-presentation'),
    coverageNote: 'Equipment and ozone-depletion mechanisms are documented in the repository source-verification report. Confirm the exact topic and page against the linked module PDF before final academic sign-off.',
  },
  module4: {
    module: 4,
    label: 'Module 4 — Biodiversity and Ecosystems',
    viewerPages: '32–46',
    fullNotesViewerPages: '32–46',
    pdf: byId('cnr-m4-notes-main'),
    alternatePdf: byId('cnr-m4-notes-pdf'),
    presentation: byId('cnr-m4-presentation'),
    coverageNote: 'Biodiversity, threats and conservation are covered in the repository audits. The five detailed biogeochemical cycles are not sufficiently developed in the supplied notes.',
  },
  module5: {
    module: 5,
    label: 'Module 5 — Climate Change and EIA',
    viewerPages: '47–57',
    fullNotesViewerPages: '47–57',
    pdf: byId('cnr-m5-notes-main'),
    alternatePdf: byId('cnr-m5-notes-pdf'),
    presentation: byId('cnr-m5-presentation'),
    coverageNote: 'Global-warming indicators and EIA are covered. Detailed India-specific examples, a complete set of climate agreements and the full ordered EIA procedure require supplementary verification.',
  },
  syllabus: byId('cnr-syllabus-2026-27'),
};

export const IA2_FULL_NOTES_AVAILABILITY = {
  title: 'BCV755B Full Notes.pdf',
  repositoryPath: null,
  status: 'NOT_IN_REPOSITORY',
  note: 'The repository verification report records a 57-page full-notes source and viewer-page ranges, but the full-notes PDF itself is not present in the current repository tree. Module-specific PDFs and presentations are linked instead.',
};

export const IA2_SOURCE_AUDIT = {
  report: 'docs/BCV755B-FOUR-PDF-VERIFICATION-REPORT.md',
  moduleAudits: [
    'docs/five-mark/MODULE-3-ANSWER-AUDIT.md',
    'docs/five-mark/MODULE-4-ANSWER-AUDIT.md',
    'docs/five-mark/MODULE-5-ANSWER-AUDIT.md',
    'docs/five-mark/SOURCE-QUESTION-REGISTER.md',
  ],
  pageReferenceConvention: 'PDF viewer pages, not inferred printed page numbers.',
};

export function getIA2ResourceHref(resource) {
  if (!resource?.repositoryPath) return null;
  const base = import.meta.env.BASE_URL || '/';
  const encodedPath = resource.repositoryPath.split('/').map((part) => encodeURIComponent(part)).join('/');
  return base + encodedPath;
}

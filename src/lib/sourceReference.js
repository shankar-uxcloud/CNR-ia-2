const PDF_PATH_PREFIX = 'resources/';

function encodeRepositoryPath(path) {
  return String(path || '').split('/').map((part) => encodeURIComponent(part)).join('/');
}

export function normalizePdfReferences(references = []) {
  if (!Array.isArray(references)) return [];
  return references.flatMap((reference, index) => {
    const path = String(reference?.repositoryPath || reference?.file || '').trim().replace(/^\/+/, '');
    if (!path.startsWith(PDF_PATH_PREFIX) || !/\.pdf$/i.test(path) || path.split('/').includes('..')) return [];
    const page = Number(reference.page);
    return [{
      id: String(reference.id || `source-${index + 1}`),
      title: String(reference.title || path.split('/').pop().replace(/%20/g, ' ')),
      description: String(reference.description || ''),
      module: reference.module ?? null,
      questionReference: String(reference.questionReference || reference.reference || ''),
      repositoryPath: path,
      page: Number.isInteger(page) && page > 0 ? page : null,
    }];
  });
}

export function getPdfViewerUrl(reference, { page, zoom = 100, fitWidth = false, baseUrl = './', baseURI = 'https://example.invalid/' } = {}) {
  if (!reference?.repositoryPath) return null;
  const path = String(reference.repositoryPath).replace(/^\/+/, '');
  if (!path.startsWith(PDF_PATH_PREFIX) || path.split('/').includes('..') || !/\.pdf$/i.test(path)) return null;
  const safePage = Number.isInteger(Number(page)) && Number(page) > 0 ? Number(page) : 1;
  const safeZoom = Math.max(50, Math.min(200, Number(zoom) || 100));
  const base = new URL(baseUrl, baseURI);
  const pdf = new URL(encodeRepositoryPath(path), base);
  pdf.hash = `page=${safePage}&zoom=${fitWidth ? 'page-width' : safeZoom}`;
  return pdf.href;
}

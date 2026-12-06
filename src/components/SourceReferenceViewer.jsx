import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, FileWarning, Minus, Plus, RefreshCw } from 'lucide-react';
import { getPdfViewerUrl, normalizePdfReferences } from '../lib/sourceReference';

function SourceUnavailable({ sourceInfo }) {
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-sunk px-6 py-10 text-center">
      <FileWarning size={30} className="text-mute" aria-hidden="true" />
      <h3 className="mt-3 text-base font-semibold text-ink">Original PDF reference unavailable</h3>
      <p className="mt-2 max-w-lg text-sm leading-relaxed text-mute">
        {sourceInfo?.doc
          ? <>The answer cites <strong className="text-ink">{sourceInfo.doc}</strong>, but no matching PDF file and verified page mapping are attached to this answer.</>
          : 'No verified PDF file and page mapping are attached to this answer.'}
        {' '}The answer content has not been changed. Add a verified PDF reference to enable side-by-side comparison.
      </p>
    </div>
  );
}

export default function SourceReferenceViewer({ references = [], sourceInfo = {}, children }) {
  const sources = useMemo(() => normalizePdfReferences(references), [references]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [fitWidth, setFitWidth] = useState(true);
  const [mobileTab, setMobileTab] = useState('answer');

  const activeSource = sources[activeIndex] || null;
  const viewerUrl = activeSource
    ? getPdfViewerUrl(activeSource, { page, zoom, fitWidth, baseUrl: import.meta.env?.BASE_URL || './', baseURI: document.baseURI })
    : null;

  useEffect(() => {
    setPage(activeSource?.page || 1);
    setZoom(100);
    setFitWidth(true);
  }, [activeSource?.id]);

  const chooseSource = (index) => {
    setActiveIndex(index);
    setPage(sources[index]?.page || 1);
    setMobileTab('source');
  };
  const updatePage = (next) => setPage((current) => Math.max(1, Number(next) || current));
  const changeZoom = (delta) => {
    setFitWidth(false);
    setZoom((current) => Math.max(50, Math.min(200, current + delta)));
  };

  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-line bg-panel" aria-label="Source reference comparison">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-4 sm:px-5">
        <div>
          <p className="eyebrow">Source verification</p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">Original PDF &amp; answer comparison</h2>
          <p className="mt-1 text-xs text-mute">Compare the study answer with its cited source without modifying the answer.</p>
        </div>
        {sources.length > 1 && (
          <label className="flex items-center gap-2 text-xs font-semibold text-mute">
            <span>Source</span>
            <select value={activeIndex} onChange={(event) => chooseSource(Number(event.target.value))} className="max-w-[220px] rounded-lg border border-line bg-sunk px-2 py-2 text-sm text-ink" aria-label="Choose source PDF">
              {sources.map((source, index) => <option key={source.id} value={index}>{source.title}</option>)}
            </select>
          </label>
        )}
      </div>

      <div className="grid grid-cols-2 gap-1 border-b border-line bg-sunk p-1 md:hidden" role="tablist" aria-label="Comparison panels">
        <button type="button" role="tab" id="source-answer-tab" aria-controls="source-answer-panel" aria-selected={mobileTab === 'answer'} onClick={() => setMobileTab('answer')} className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${mobileTab === 'answer' ? 'bg-panel text-brand shadow-soft' : 'text-mute'}`}>Answer</button>
        <button type="button" role="tab" id="source-pdf-tab" aria-controls="source-pdf-panel" aria-selected={mobileTab === 'source'} onClick={() => setMobileTab('source')} className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${mobileTab === 'source' ? 'bg-panel text-brand shadow-soft' : 'text-mute'}`}>Source PDF {sources.length > 0 ? `(${sources.length})` : ''}</button>
      </div>

      <div className="grid min-w-0 md:grid-cols-2">
        <div id="source-answer-panel" role="tabpanel" className={`min-w-0 border-b border-line p-4 sm:p-5 md:border-b-0 md:border-r ${mobileTab === 'answer' ? '' : 'hidden md:block'}`}>
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-ink">Study answer</h3>
            <span className="rounded-md bg-brand/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-brand">Current answer</span>
          </div>
          <div className="max-h-[78vh] min-h-[320px] overflow-y-auto rounded-xl border border-line bg-sunk p-4 text-sm leading-relaxed text-ink">
            {children}
          </div>
        </div>

        <div id="source-pdf-panel" role="tabpanel" className={`min-w-0 p-4 sm:p-5 ${mobileTab === 'source' ? '' : 'hidden md:block'}`}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="min-w-0 truncate text-sm font-bold text-ink">Original source {activeSource?.title ? `· ${activeSource.title}` : ''}</h3>
            {activeSource && <a href={viewerUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand hover:underline">Open separately <ArrowUpRight size={13}/></a>}
          </div>
          {activeSource ? (
            <>
              {(activeSource.description || activeSource.questionReference || activeSource.module) && (
                <p className="mb-2 text-xs leading-relaxed text-mute">
                  {activeSource.module ? `Module ${activeSource.module} · ` : ''}
                  {activeSource.questionReference ? `Reference: ${activeSource.questionReference}. ` : ''}
                  {activeSource.description}
                </p>
              )}
              <div className="mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-sunk p-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-mute">
                  Page
                  <input type="number" min="1" value={page} onChange={(event) => updatePage(event.target.value)} className="w-16 rounded-md border border-line bg-panel px-2 py-1.5 text-sm text-ink" aria-label="PDF page number"/>
                </label>
                <button type="button" onClick={() => updatePage(page - 1)} disabled={page <= 1} className="btn-ghost !px-2 !py-1.5" aria-label="Previous PDF page"><ChevronLeft size={16}/></button>
                <button type="button" onClick={() => updatePage(page + 1)} className="btn-ghost !px-2 !py-1.5" aria-label="Next PDF page"><ChevronRight size={16}/></button>
                <span className="mx-1 h-5 w-px bg-line" aria-hidden="true"/>
                <button type="button" onClick={() => changeZoom(-10)} disabled={!fitWidth && zoom <= 50} className="btn-ghost !px-2 !py-1.5" aria-label="Zoom out"><Minus size={15}/></button>
                <span className="min-w-10 text-center text-xs tabular-nums text-mute">{fitWidth ? 'Fit' : `${zoom}%`}</span>
                <button type="button" onClick={() => changeZoom(10)} disabled={!fitWidth && zoom >= 200} className="btn-ghost !px-2 !py-1.5" aria-label="Zoom in"><Plus size={15}/></button>
                <button type="button" onClick={() => { setFitWidth(true); setZoom(100); }} className={`rounded-lg px-2 py-1.5 text-xs font-semibold ${fitWidth ? 'bg-brand/10 text-brand' : 'text-mute hover:bg-panel'}`}>Fit width</button>
                <button type="button" onClick={() => { setPage(activeSource.page || 1); setFitWidth(true); setZoom(100); }} className="btn-ghost !px-2 !py-1.5" aria-label="Reset PDF view"><RefreshCw size={14}/></button>
              </div>
              <div className="h-[68vh] min-h-[360px] overflow-hidden rounded-xl border border-line bg-sunk">
                <iframe key={viewerUrl} title={`PDF source: ${activeSource.title}`} src={viewerUrl} loading="lazy" className="h-full w-full border-0" />
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-mute">
                {activeSource.page ? `Verified source page: ${activeSource.page}.` : 'No exact source page is recorded; use the page control to inspect the document.'}
                {' '}Page highlighting depends on the browser PDF viewer and is not available consistently across browsers.
              </p>
            </>
          ) : <SourceUnavailable sourceInfo={sourceInfo}/>}
        </div>
      </div>
    </section>
  );
}

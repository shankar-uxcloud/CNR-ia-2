import { useCallback, useEffect, useRef, useState } from 'react';
import { ListTree, BookOpen } from 'lucide-react';
import './UniversalAnswerNavigation.css';

const slugify = (value) => String(value || '')
  .toLowerCase()
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')
  .slice(0, 64);

function headingLabel(node) {
  const text = (node.getAttribute('data-answer-heading') || node.textContent || '')
    .replace(/\s+/g, ' ')
    .trim();
  return text.replace(/^\s*(?:\d+(?:\.\d+)*[.)]?|[A-Z][.)])\s+/, '').trim() || text;
}

function collectHeadings(root, contentId) {
  const semantic = [...root.querySelectorAll('h2, h3, h4, h5, [data-answer-heading]')];
  const boldLeadIns = [...root.querySelectorAll('p > strong:first-child, p > b:first-child')]
    .filter((node) => {
      const label = headingLabel(node);
      return label && label.length <= 90 && node.parentElement?.textContent.trim().length <= 180;
    })
    .map((node) => node.parentElement);
  const candidates = [...new Set([...semantic, ...boldLeadIns])].filter((node) =>
    !node.closest('.no-print,[hidden],[aria-hidden="true"]') &&
    !node.closest('[data-answer-nav-ignore]') &&
    headingLabel(node)
  );
  const used = new Set();
  return candidates.map((node, index) => {
    const title = headingLabel(node);
    let id = node.id;
    if (!id || used.has(id) || (document.getElementById(id) && document.getElementById(id) !== node)) {
      const base = [contentId, slugify(title) || 'section', index + 1].join('-');
      id = base;
      let suffix = 2;
      while ((document.getElementById(id) && document.getElementById(id) !== node) || used.has(id)) {
        id = base + '-' + suffix++;
      }
      node.id = id;
    }
    used.add(id);
    node.classList.add('uar-scroll-target');
    if (!node.hasAttribute('tabindex')) node.setAttribute('tabindex', '-1');
    return { id, title, level: Number(node.tagName?.slice(1)) || 3, node };
  });
}

/**
 * Shared, DOM-driven table of contents and reading progress for an answer root.
 * It observes the rendered answer rather than requiring per-answer heading arrays.
 */
export default function UniversalAnswerNavigation({ contentId, label = 'On this page', className = '' }) {
  const [items, setItems] = useState([]);
  const [activeId, setActiveId] = useState('');
  const progressRef = useRef(null);
  const percentRef = useRef(null);
  const progressTrackRef = useRef(null);
  const rootRef = useRef(null);

  const updateProgress = useCallback(() => {
    const root = rootRef.current;
    if (!root || !progressRef.current || !percentRef.current) return;
    const rect = root.getBoundingClientRect();
    const maxDistance = Math.max(0, rect.height - window.innerHeight);
    let progress = maxDistance > 0
      ? Math.min(1, Math.max(0, -rect.top / maxDistance))
      : (rect.top <= 0 && rect.bottom <= window.innerHeight ? 1 : 0);
    if (rect.top > window.innerHeight || rect.bottom < 0) progress = rect.bottom < 0 ? 1 : 0;
    const value = Math.round(progress * 100);
    progressRef.current.style.width = value + '%';
    percentRef.current.textContent = value + '%';
    progressTrackRef.current?.setAttribute('aria-valuenow', String(value));
  }, []);

  useEffect(() => {
    const root = document.getElementById(contentId);
    rootRef.current = root;
    if (!root) {
      setItems([]);
      return undefined;
    }

    let disposed = false;
    let frame = 0;
    const refresh = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (disposed) return;
        const next = collectHeadings(root, contentId);
        setItems(next.map(({ id, title, level }) => ({ id, title, level })));
        setActiveId((current) => next.some((item) => item.id === current) ? current : next[0]?.id || '');
        updateProgress();
      });
    };
    refresh();

    const mutationObserver = typeof MutationObserver !== 'undefined'
      ? new MutationObserver(refresh)
      : null;
    mutationObserver?.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden'] });

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateProgress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onScroll) : null;
    resizeObserver?.observe(root);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      mutationObserver?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      rootRef.current = null;
    };
  }, [contentId, updateProgress]);

  useEffect(() => {
    if (!items.length || typeof IntersectionObserver === 'undefined') return undefined;
    const root = rootRef.current;
    if (!root) return undefined;
    const nodes = items.map((item) => document.getElementById(item.id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveId(visible[0].target.id);
    }, { rootMargin: '-112px 0px -66% 0px', threshold: [0, 0.1, 0.5] });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [items]);

  const navigate = (item, updateHistory = true) => {
    const target = document.getElementById(item.id);
    if (!target) return;
    const hidden = target.closest('[hidden]');
    if (hidden) {
      const section = hidden.closest('section');
      const trigger = section?.querySelector('h2 button[aria-expanded="false"]');
      trigger?.click();
    }
    if (updateHistory && window.history?.pushState) {
      window.history.pushState({ ...(window.history.state || {}), __cnrAnswerSection: item.id }, '', window.location.href);
    }
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      target.focus({ preventScroll: true });
    });
    setActiveId(item.id);
  };

  useEffect(() => {
    const onPopState = (event) => {
      const id = event.state?.__cnrAnswerSection;
      const item = items.find((entry) => entry.id === id);
      if (item) navigate(item, false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [items]);

  return (
    <section className={'uar-panel no-print ' + className} aria-label="Answer navigation and reading progress">
      <div className="uar-progress-row">
        <div className="uar-progress-title"><BookOpen size={16} aria-hidden="true"/><span>Reading progress</span></div>
        <strong ref={percentRef} className="uar-percent" aria-live="off">0%</strong>
      </div>
      <div ref={progressTrackRef} className="uar-progress-track" role="progressbar" aria-label="Answer reading progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
        <span ref={progressRef} className="uar-progress-fill"/>
      </div>
      {items.length > 0 && (
        <details className="uar-toc" open>
          <summary><ListTree size={16} aria-hidden="true"/><span>{label}</span><span className="uar-count">{items.length} sections</span></summary>
          <nav aria-label={label}>
            <ol>
              {items.map((item) => (
                <li key={item.id} className={activeId === item.id ? 'is-active' : ''} data-level={item.level}>
                  <button type="button" onClick={() => navigate(item)} aria-current={activeId === item.id ? 'location' : undefined}>
                    <span>{item.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </details>
      )}
    </section>
  );
}

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, ChevronLeft, ChevronRight } from 'lucide-react';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function HorizontalQuestionNavigator({ groups, title = 'Question navigator', description = 'Select a subquestion to jump directly to its complete answer. The active question follows your reading position.', navigatorId = 'question-navigator', hashRoute = null, onActiveChange, onNavigate, observationKey }) {
  const trackRef = useRef(null);
  const chipRefs = useRef(new Map());
  const initialHashSyncRef = useRef(false);
  const items = useMemo(() => groups.flatMap((group) => group.items), [groups]);
  const [activeId, setActiveId] = useState(() => items[0]?.id || '');
  const activeIndex = items.findIndex((item) => item.id === activeId);

  useEffect(() => {
    if (!items.some((item) => item.id === activeId)) setActiveId(items[0]?.id || '');
  }, [items, activeId]);

  const revealActiveChip = useCallback((id, behavior = 'smooth') => {
    const track = trackRef.current;
    const chip = chipRefs.current.get(id);
    if (!track || !chip) return;
    const chipLeft = chip.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    const chipRight = chipLeft + chip.offsetWidth;
    const visibleLeft = track.scrollLeft;
    const visibleRight = visibleLeft + track.clientWidth;
    if (chipLeft < visibleLeft) track.scrollTo({ left: Math.max(0, chipLeft - 16), behavior: reduceMotion() ? 'auto' : behavior });
    else if (chipRight > visibleRight) track.scrollTo({ left: chipRight - track.clientWidth + 16, behavior: reduceMotion() ? 'auto' : behavior });
  }, []);

  const hashForQuestion = useCallback((id) => hashRoute
    ? '#' + hashRoute + '?question=' + encodeURIComponent(id)
    : '#' + id, [hashRoute]);
  const questionFromHash = useCallback(() => {
    if (hashRoute) return new URLSearchParams(window.location.hash.split('?')[1] || '').get('question') || '';
    return decodeURIComponent(window.location.hash.slice(1));
  }, [hashRoute]);

  const navigateTo = useCallback((id, pushHistory = true) => {
    const item = items.find((entry) => entry.id === id);
    const target = document.getElementById(id);
    const targetVisible = !!target && target.getClientRects().length > 0;
    if (pushHistory && window.location.hash !== hashForQuestion(id)) window.history.pushState({ questionNavigator: true }, '', hashForQuestion(id));
    if (item) onNavigate?.(item, { targetAvailable: targetVisible });
    setActiveId(id);
    if (item) onActiveChange?.(item);
    revealActiveChip(id);
    if (targetVisible) target.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    else if (item && (onNavigate || onActiveChange)) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' }));
  }, [hashForQuestion, items, onActiveChange, onNavigate, revealActiveChip]);

  useEffect(() => {
    const validIds = new Set(items.map((item) => item.id));
    const syncHash = () => {
      const id = questionFromHash();
      if (!validIds.has(id)) return;
      const item = items.find((entry) => entry.id === id);
      const target = document.getElementById(id);
      const targetVisible = !!target && target.getClientRects().length > 0;
      if (item && !targetVisible) onNavigate?.(item, { targetAvailable: false });
      setActiveId(id);
      if (item) onActiveChange?.(item);
      revealActiveChip(id, 'auto');
      if (targetVisible) target.scrollIntoView({ behavior: 'auto', block: 'start' });
      else if (item && (onNavigate || onActiveChange)) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' }));
    };
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      const id = visible[0]?.target.id;
      if (!id || !validIds.has(id)) return;
      const item = items.find((entry) => entry.id === id);
      setActiveId(id);
      if (item) onActiveChange?.(item);
      revealActiveChip(id);
      if (window.location.hash !== hashForQuestion(id)) window.history.replaceState({ questionNavigator: true }, '', hashForQuestion(id));
    }, { rootMargin: '-12% 0px -72% 0px', threshold: 0 });
    items.forEach((item) => {
      const target = document.getElementById(item.id);
      if (target) observer.observe(target);
    });
    window.addEventListener('popstate', syncHash);
    window.addEventListener('hashchange', syncHash);
    if (!initialHashSyncRef.current) {
      initialHashSyncRef.current = true;
      if (window.location.hash) requestAnimationFrame(syncHash);
    }
    return () => {
      observer.disconnect();
      window.removeEventListener('popstate', syncHash);
      window.removeEventListener('hashchange', syncHash);
    };
  }, [hashForQuestion, items, onActiveChange, onNavigate, observationKey, questionFromHash, revealActiveChip]);

  const scrollTrack = (direction) => {
    const track = trackRef.current;
    if (track) track.scrollBy({ left: direction * Math.max(220, track.clientWidth * 0.72), behavior: reduceMotion() ? 'auto' : 'smooth' });
  };
  const activeItem = items[activeIndex];
  const backToNavigator = () => document.getElementById(navigatorId)?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });

  return <nav id={navigatorId} className="horizontal-question-navigator" aria-label="Question paper navigation">
    <div className="horizontal-question-navigator-heading">
      <div className="min-w-0"><p className="eyebrow">JUMP TO ANSWER</p><h2>{title}</h2><p>{description}</p></div>
      <span className="horizontal-question-count">{items.length} subquestions</span>
    </div>
    <div className="horizontal-question-navigator-controls">
      <button type="button" className="horizontal-question-scroll-control" onClick={() => scrollTrack(-1)} aria-label="Scroll questions left"><ChevronLeft size={17}/></button>
      <div ref={trackRef} className="horizontal-question-track" aria-label="Question groups">
        {groups.map((group, groupIndex) => <div className="horizontal-question-group" key={group.id || group.label}>
          <span className="horizontal-question-group-label">{group.label}</span>
          <div className="horizontal-question-group-chips">
            {group.items.map((item) => <button key={item.id} ref={(node) => { if (node) chipRefs.current.set(item.id, node); else chipRefs.current.delete(item.id); }} type="button" className={'horizontal-question-chip' + (activeId === item.id ? ' is-active' : '')} aria-current={activeId === item.id ? 'location' : undefined} aria-label={'Go to ' + item.label + (item.question ? ' — ' + item.question : '')} title={item.question || item.label} onClick={() => navigateTo(item.id)}>{item.label}</button>)}
          </div>
          {groupIndex < groups.length - 1 && <span className="horizontal-question-group-separator" aria-hidden="true"/>}
        </div>)}
      </div>
      <button type="button" className="horizontal-question-scroll-control" onClick={() => scrollTrack(1)} aria-label="Scroll questions right"><ChevronRight size={17}/></button>
    </div>
    <div className="horizontal-question-footer">
      <span aria-live="polite">Viewing: <strong>{activeItem?.label || '—'}</strong>{activeItem?.module ? ' · ' + activeItem.module : ''}</span>
      <div className="horizontal-question-actions">
        <button type="button" onClick={() => navigateTo(items[activeIndex - 1]?.id)} disabled={activeIndex <= 0}>Previous</button>
        <button type="button" onClick={() => navigateTo(items[activeIndex + 1]?.id)} disabled={activeIndex < 0 || activeIndex >= items.length - 1}>Next</button>
        <button type="button" onClick={backToNavigator}><ArrowUp size={13}/> Back to navigator</button>
      </div>
    </div>
  </nav>;
}

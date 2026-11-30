import { useEffect, useMemo, useState } from 'react';
import { Bookmark, CheckSquare, RotateCcw } from 'lucide-react';

const STORAGE_KEY = 'cnr-answer-study-tools-v1';
function readState() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch { return {}; }
}

/** Small, shared per-answer revision controls. Progress is stored locally and never changes source answer content. */
export default function AnswerStudyTools({ answerId, title, checklist = [], marksLabel = 'Expanded study answer' }) {
  const [saved, setSaved] = useState(readState);
  const [showChecklist, setShowChecklist] = useState(false);
  const item = saved[answerId] || { bookmarked: false, checked: [] };
  const tasks = useMemo(() => [...new Set(checklist.filter(Boolean))].slice(0, 12), [checklist]);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch { /* local storage may be unavailable */ }
  }, [saved]);
  const checked = new Set(Array.isArray(item.checked) ? item.checked : []);
  const toggleBookmark = () => setSaved(current => {
    const previous = current[answerId] || { checked: [] };
    return { ...current, [answerId]: { ...previous, bookmarked: !previous.bookmarked } };
  });
  const toggleTask = (task) => setSaved(current => {
    const previous = current[answerId] || { bookmarked: false, checked: [] };
    const next = new Set(previous.checked || []);
    if (next.has(task)) next.delete(task); else next.add(task);
    return { ...current, [answerId]: { ...previous, checked: [...next] } };
  });
  const reset = () => setSaved(current => ({ ...current, [answerId]: { bookmarked: !!item.bookmarked, checked: [] } }));
  const percent = tasks.length ? Math.round((tasks.filter(task => checked.has(task)).length / tasks.length) * 100) : 0;
  return <section className="answer-study-tools no-print" aria-label={`Study tools for ${title || answerId}`}>
    <div className="answer-study-tools-head">
      <div><span className="answer-study-kicker">ACTIVE REVISION</span><strong>{marksLabel}</strong></div>
      <div className="answer-study-actions">
        <button type="button" onClick={toggleBookmark} aria-pressed={!!item.bookmarked} className={item.bookmarked ? 'is-active' : ''}><Bookmark size={15} fill={item.bookmarked ? 'currentColor' : 'none'}/>{item.bookmarked ? 'Bookmarked' : 'Bookmark'}</button>
        <button type="button" onClick={() => setShowChecklist(value => !value)} aria-expanded={showChecklist}><CheckSquare size={15}/>{showChecklist ? 'Hide checklist' : 'Exam checklist'}</button>
      </div>
    </div>
    {showChecklist && <div className="answer-study-checklist">
      <div className="answer-study-progress"><span>{checked.size} / {tasks.length} covered</span><strong>{percent}%</strong></div>
      <div className="answer-study-track"><span style={{ width: percent + '%' }}/></div>
      {tasks.length ? <ul>{tasks.map(task => <li key={task}><label><input type="checkbox" checked={checked.has(task)} onChange={() => toggleTask(task)}/><span>{task}</span></label></li>)}</ul> : <p className="text-sm text-mute">No section headings are available for a checklist on this answer.</p>}
      <button type="button" className="answer-study-reset" onClick={reset}><RotateCcw size={13}/> Reset checklist</button>
    </div>}
  </section>;
}

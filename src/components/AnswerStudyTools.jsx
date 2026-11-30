import { useEffect, useMemo, useState } from 'react';
import { Bookmark, CheckSquare, Copy, RotateCcw } from 'lucide-react';

const STORAGE_KEY = 'cnr-answer-study-tools-v1';
function readState() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch { return {}; }
}

/** Per-answer revision controls. Progress is stored locally without modifying answer content. */
export default function AnswerStudyTools({
  answerId, title, topic, readingText = '', copyText = '', contentElementId, printElementId,
  checklist = [], marksLabel = 'Expanded study answer'
}) {
  const [saved, setSaved] = useState(readState);
  const [showChecklist, setShowChecklist] = useState(false);
  const [copied, setCopied] = useState(false);
  const [domReadingText, setDomReadingText] = useState('');
  const item = saved[answerId] || { bookmarked: false, checked: [] };
  const tasks = useMemo(() => [...new Set(checklist.filter(Boolean))].slice(0, 12), [checklist]);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch { /* storage may be unavailable */ }
  }, [saved]);
  const checked = new Set(Array.isArray(item.checked) ? item.checked : []);
  const toggleBookmark = () => setSaved(current => {
    const previous = current[answerId] || { checked: [] };
    return { ...current, [answerId]: { ...previous, bookmarked: !previous.bookmarked } };
  });
  const toggleTask = task => setSaved(current => {
    const previous = current[answerId] || { bookmarked: false, checked: [] };
    const next = new Set(previous.checked || []);
    if (next.has(task)) next.delete(task); else next.add(task);
    return { ...current, [answerId]: { ...previous, checked: [...next] } };
  });
  const reset = () => setSaved(current => ({ ...current, [answerId]: { bookmarked: !!item.bookmarked, checked: [] } }));
  const percent = tasks.length ? Math.round((tasks.filter(task => checked.has(task)).length / tasks.length) * 100) : 0;
  useEffect(() => {
    if (readingText || copyText || !contentElementId) return;
    const source = document.getElementById(contentElementId);
    setDomReadingText(source ? (source.innerText || source.textContent || '') : '');
  }, [contentElementId, readingText, copyText]);
  const wordSource = readingText || copyText || domReadingText || tasks.join(' ');
  const readingMinutes = Math.max(1, Math.ceil(wordSource.trim().split(/\s+/).filter(Boolean).length / 200));
  const completionLabel = percent === 100 ? 'Checklist complete' : checked.size ? 'In progress' : 'Not started';

  const printAnswer = () => {
    if (!printElementId) return;
    const target = document.getElementById(printElementId);
    if (!target) return;
    target.setAttribute('data-print-target', 'true');
    const reset = () => {
      target.removeAttribute('data-print-target');
      document.body.removeAttribute('data-print-answer');
      window.removeEventListener('afterprint', reset);
    };
    document.body.setAttribute('data-print-answer', 'true');
    window.addEventListener('afterprint', reset);
    window.print();
  };

  const copyAnswer = async () => {
    let text = copyText;
    if (!text && contentElementId) {
      const source = document.getElementById(contentElementId);
      if (source) {
        const clone = source.cloneNode(true);
        clone.querySelectorAll('.no-print, button, input').forEach(node => node.remove());
        text = clone.innerText || clone.textContent || '';
      }
    }
    if (!text) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(text);
      else {
        const field = document.createElement('textarea');
        field.value = text;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        document.execCommand('copy');
        field.remove();
      }
      setCopied(true);
    } catch { setCopied(false); }
  };

  return <section className="answer-study-tools no-print" aria-label={'Study tools for ' + (title || answerId)}>
    <div className="answer-study-tools-head">
      <div>
        <span className="answer-study-kicker">ACTIVE REVISION</span>
        <strong>{marksLabel}</strong>
        <span className="answer-study-meta">{topic ? topic + ' · ' : ''}{readingMinutes} min read · {completionLabel}</span>
      </div>
      <div className="answer-study-actions">
        <button type="button" onClick={toggleBookmark} aria-pressed={!!item.bookmarked} className={item.bookmarked ? 'is-active' : ''}>
          <Bookmark size={15} fill={item.bookmarked ? 'currentColor' : 'none'}/>{item.bookmarked ? 'Bookmarked' : 'Bookmark'}
        </button>
        <button type="button" onClick={copyAnswer} disabled={!copyText && !contentElementId}>
          <Copy size={15}/>{copied ? 'Copied' : 'Copy answer'}
        </button>
        {printElementId && <button type="button" onClick={printAnswer}>Print answer</button>}
        <button type="button" onClick={() => setShowChecklist(value => !value)} aria-expanded={showChecklist}>
          <CheckSquare size={15}/>{showChecklist ? 'Hide checklist' : 'Exam checklist'}
        </button>
      </div>
    </div>
    <span className="sr-only" aria-live="polite">{copied ? 'Answer copied to clipboard.' : ''}</span>
    {showChecklist && <div className="answer-study-checklist">
      <div className="answer-study-progress"><span>{checked.size} / {tasks.length} covered</span><strong>{percent}%</strong></div>
      <div className="answer-study-track"><span style={{ width: percent + '%' }}/></div>
      {tasks.length ? <ul>{tasks.map(task => <li key={task}>
        <label><input type="checkbox" checked={checked.has(task)} onChange={() => toggleTask(task)}/><span>{task}</span></label>
      </li>)}</ul> : <p className="text-sm text-mute">No section headings are available for a checklist on this answer.</p>}
      <button type="button" className="answer-study-reset" onClick={reset}><RotateCcw size={13}/> Reset checklist</button>
    </div>}
  </section>;
}

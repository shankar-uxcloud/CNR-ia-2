import { useRef } from 'react';
import './ModuleTabs.css';

const DEFAULT_MODULES = [1, 2, 3, 4, 5];

export default function ModuleTabs({
  value,
  onChange,
  modules = DEFAULT_MODULES,
  label = 'Filter questions by module',
  className = '',
}) {
  const tabRefs = useRef([]);

  const selectWithKeyboard = (event, index) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % modules.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + modules.length) % modules.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = modules.length - 1;
    else return;
    event.preventDefault();
    onChange(modules[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  return <div className={`cnr-module-tabs-wrap ${className}`}>
    <div className="cnr-module-tabs" role="tablist" aria-label={label} aria-orientation="horizontal">
      {modules.map((module, index) => {
        const selected = Number(value) === Number(module);
        return <button
          key={module}
          ref={(node) => { tabRefs.current[index] = node; }}
          type="button"
          role="tab"
          id={`cnr-module-tab-${module}`}
          aria-selected={selected}
          aria-controls={`cnr-module-panel-${module}`}
          tabIndex={selected ? 0 : -1}
          className={`cnr-module-tab${selected ? ' is-active' : ''}`}
          onClick={() => onChange(module)}
          onKeyDown={(event) => selectWithKeyboard(event, index)}
        >
          <svg className="cnr-module-tab-art" viewBox="0 0 44 34" aria-hidden="true" focusable="false">
            <path className="cnr-module-tab-orbit" d="M4 17C4 8.8 10.8 2 19 2h6c8.2 0 15 6.8 15 15s-6.8 15-15 15h-6C10.8 32 4 25.2 4 17Z"/>
            <path className="cnr-module-tab-mark" d="M14 17.5 19 22l11-11"/>
            <circle className="cnr-module-tab-dot" cx="34" cy="7" r="2.2"/>
          </svg>
          <span>M{module}</span>
          <span className="cnr-module-tab-indicator" aria-hidden="true"/>
        </button>;
      })}
    </div>
  </div>;
}

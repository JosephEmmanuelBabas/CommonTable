import { useId } from 'react';

export function AnonymousToggle({ checked, onChange, label = 'Post anonymously', hint }) {
  const id = useId();
  return (
    <div className="anon-toggle">
      <input id={id} type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <label htmlFor={id}>
        <span className="anon-toggle__label">{label}</span>
        {hint && <span className="anon-toggle__hint muted">{hint}</span>}
      </label>
    </div>
  );
}

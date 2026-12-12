import { Eye, EyeOff } from 'lucide-react';

// Labelled input with optional leading icon, trailing slot and error text.
// React 19 passes `ref` as a normal prop, so react-hook-form's register() can be spread in.
export function TextField({ label, icon: Icon, error, hint, trailing, ref, id, ...inputProps }) {
  const inputId = id || inputProps.name;
  return (
    <div className="space-y-1.5">
      {label && <label htmlFor={inputId} className="text-sm font-medium">{label}</label>}
      <label className={`input w-full ${error ? 'input-error' : ''}`}>
        {Icon && <Icon size={16} className="shrink-0 opacity-50" aria-hidden="true" />}
        <input ref={ref} id={inputId} className="grow" aria-invalid={Boolean(error)} {...inputProps} />
        {trailing}
      </label>
      {error ? (
        <p className="text-xs text-error">{error}</p>
      ) : hint ? (
        <p className="text-xs text-base-content/50">{hint}</p>
      ) : null}
    </div>
  );
}

export function PasswordToggle({ visible, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="opacity-50 transition-opacity hover:opacity-100"
      aria-label={visible ? 'Hide password' : 'Show password'}
    >
      {visible ? <EyeOff size={16} /> : <Eye size={16} />}
    </button>
  );
}

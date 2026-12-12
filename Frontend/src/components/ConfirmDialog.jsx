import { TriangleAlert } from 'lucide-react';

function ConfirmDialog({ open, title, message, confirmLabel = 'Confirm', busy = false, onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="modal modal-open" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <div className="modal-box max-w-md border border-base-300">
        <div className="flex gap-4">
          <div className="grid size-10 shrink-0 place-items-center rounded-full bg-error/10 text-error">
            <TriangleAlert size={20} />
          </div>
          <div>
            <h3 id="confirm-title" className="text-lg font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-base-content/70">{message}</p>
          </div>
        </div>
        <div className="modal-action">
          <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={busy}>Cancel</button>
          <button type="button" className="btn btn-error" onClick={onConfirm} disabled={busy}>
            {busy && <span className="loading loading-spinner loading-sm" />}
            {confirmLabel}
          </button>
        </div>
      </div>
      <div className="modal-backdrop" onClick={busy ? undefined : onCancel} />
    </div>
  );
}

export default ConfirmDialog;

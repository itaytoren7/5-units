import { useEffect, useRef, type FormEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import './journal.css';

/**
 * A native modal <dialog>, portalled to <body>. Esc and a click on the backdrop close it without saving
 * (skipping is always allowed). The body scrolls; the footer stays at the bottom. Enter submits the form.
 */
export function JournalDialog({ open, onClose, title, description, children, footer, onSubmit }: { open: boolean; onClose: () => void; title: ReactNode; description?: ReactNode; children: ReactNode; footer?: ReactNode; onSubmit?: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else if (!open && dialog.open) {
      dialog.close();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Closing on unmount (navigation) as well.
  useEffect(() => {
    const dialog = ref.current;
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);

  if (typeof document === 'undefined') return null;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit?.();
  };

  return createPortal(
    <dialog
      ref={ref}
      className="journal-dialog"
      dir="rtl"
      aria-label={typeof title === 'string' ? title : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {open && (
        <form className="journal-dialog-panel" onSubmit={submit} noValidate>
          <div className="journal-dialog-head">
            <div className="min-w-0">
              <h2 className="text-xl font-bold">{title}</h2>
              {description && <p className="mt-0.5 text-sm text-muted">{description}</p>}
            </div>
            <button type="button" className="btn btn-ghost btn-icon shrink-0" aria-label="סגירה בלי לשמור" onClick={onClose}>
              <X size={20} />
            </button>
          </div>
          <div className="journal-dialog-body">{children}</div>
          {footer && <div className="journal-dialog-foot">{footer}</div>}
        </form>
      )}
    </dialog>,
    document.body,
  );
}

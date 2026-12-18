import { useEffect, useRef, useState, type ReactNode } from "react";

export function useDismiss(open: boolean, onClose: () => void, ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, ref]);
}

export function Menu({
  trigger,
  children,
  align = "right",
  className = "",
  label,
}: {
  trigger: (props: { open: boolean; toggle: () => void }) => ReactNode;
  children: (close: () => void) => ReactNode;
  align?: "left" | "right";
  className?: string;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);
  useDismiss(open, close, ref);
  return (
    <div className={`menu-wrap ${className}`} ref={ref}>
      {trigger({ open, toggle: () => setOpen((o) => !o) })}
      {open && (
        <div className={`menu menu--${align}`} role="menu" aria-label={label}>
          {children(close)}
        </div>
      )}
    </div>
  );
}

export function MenuItem({
  children,
  hint,
  onClick,
  disabled,
  checked,
}: {
  children: ReactNode;
  hint?: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  checked?: boolean;
}) {
  return (
    <button type="button" role={checked === undefined ? "menuitem" : "menuitemradio"} aria-checked={checked} className="menu__item" onClick={onClick} disabled={disabled}>
      {checked !== undefined && <span className={`menu__radio ${checked ? "is-on" : ""}`} aria-hidden="true" />}
      <span className="menu__label">{children}</span>
      {hint && <span className="menu__hint">{hint}</span>}
    </button>
  );
}

export function Sheet({
  open,
  onClose,
  eyebrow,
  title,
  children,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="sheet-layer" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`sheet ${wide ? "sheet--wide" : ""}`} role="dialog" aria-modal="true" aria-label={typeof title === "string" ? title : eyebrow}>
        <div className="sheet__head">
          <div>
            <div className="eyebrow">{eyebrow}</div>
            <div className="sheet__title">{title}</div>
          </div>
          <button type="button" className="icon-btn" aria-label="Close" onClick={onClose}>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
        </div>
        <div className="sheet__body">{children}</div>
      </div>
    </div>
  );
}

export function Confirm({
  open,
  title,
  body,
  confirmLabel,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  body: ReactNode;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCancel();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onCancel]);
  if (!open) return null;
  return (
    <div className="dialog-layer" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title">
        <h2 id="dialog-title" className="dialog__title">
          {title}
        </h2>
        <div className="dialog__body">{body}</div>
        <div className="dialog__row">
          <button type="button" className="btn btn--ghost" ref={ref} onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn--danger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export interface PopoverState {
  x: number;
  y: number;
  below: boolean;
}

export function SelectionPopover({ state, onActivate }: { state: PopoverState | null; onActivate: () => void }) {
  if (!state) return null;
  return (
    <div
      className={`sel-pop ${state.below ? "sel-pop--below" : ""}`}
      style={{ left: state.x, top: state.y }}
      role="toolbar"
      aria-label="Selection actions"
    >
      <button
        type="button"
        className="sel-pop__btn"
        onMouseDown={(e) => e.preventDefault()}
        onClick={onActivate}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 12.5h10" stroke="#F5D061" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M5 9.5l5.5-5.5 2 2L7 11.5H5v-2z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
        Highlight &amp; Comment
      </button>
    </div>
  );
}

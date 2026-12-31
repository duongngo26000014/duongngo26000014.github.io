import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** Keep in sync with the `duration-200` class used on the overlay below. */
export const MODAL_FADE_DURATION_MS = 200;

interface ModalProps {
  /** Whether the modal should be shown. Toggling it triggers the fade in / fade out. */
  open: boolean;
  /** Called when the user clicks the backdrop or presses Escape. */
  onClose: () => void;
  /** Accessible name of the dialog. */
  ariaLabel: string;
  children: ReactNode;
  /** Layout, z-index, padding and background of the full-screen overlay. */
  overlayClassName?: string;
  /** Classes of the centered panel. Ignored when `bare` is true. */
  panelClassName?: string;
  /**
   * Render children directly inside the overlay (no panel wrapper).
   * Children are then responsible for stopping click propagation where needed.
   */
  bare?: boolean;
  /** Close when Escape is pressed. Disable it to handle keyboard events yourself. */
  closeOnEscape?: boolean;
  /** Close when the backdrop is clicked. */
  closeOnBackdropClick?: boolean;
}

export function Modal({
  open,
  onClose,
  ariaLabel,
  children,
  overlayClassName = "z-50 items-center justify-center bg-black/70 p-3 sm:p-5",
  panelClassName = "",
  bare = false,
  closeOnEscape = true,
  closeOnBackdropClick = true,
}: ModalProps) {
  // `mounted` keeps the DOM alive during the fade-out; `visible` drives the opacity.
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      // Wait two frames so the initial `opacity-0` is painted before transitioning.
      let innerFrame = 0;
      const outerFrame = requestAnimationFrame(() => {
        innerFrame = requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        cancelAnimationFrame(outerFrame);
        cancelAnimationFrame(innerFrame);
      };
    }

    setVisible(false);
    const timeout = window.setTimeout(
      () => setMounted(false),
      MODAL_FADE_DURATION_MS
    );
    return () => window.clearTimeout(timeout);
  }, [open]);

  useEffect(() => {
    if (!open || !closeOnEscape) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, closeOnEscape, onClose]);

  if (!mounted || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      aria-hidden={!open}
      className={`fixed inset-0 flex backdrop-blur-xs transition-opacity duration-200 ease-out motion-reduce:transition-none ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      } ${overlayClassName}`}
      onClick={(e) => {
        e.stopPropagation();
        if (closeOnBackdropClick) onClose();
      }}
    >
      {bare ? (
        children
      ) : (
        <div className={panelClassName} onClick={(e) => e.stopPropagation()}>
          {children}
        </div>
      )}
    </div>,
    document.body
  );
}

"use client";

import { Close, ShoppingCart } from "@carbon/icons-react";
import { HeaderPanel } from "@carbon/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Toggle button and slide-in panel. The cart count and contents are server-rendered
// and passed in as slots, so this client component only owns the open/closed state.
export function CartOverlay({
  badge,
  children,
}: {
  badge: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="cart-overlay">
      <button
        type="button"
        className="cds--header__action cart-action"
        aria-label="Cart"
        aria-expanded={open}
        aria-controls="cart-panel"
        onClick={() => setOpen((value) => !value)}
      >
        <ShoppingCart size={20} />
        {badge}
      </button>
      <HeaderPanel expanded={open} className="cart-panel">
        <div
          id="cart-panel"
          role="region"
          aria-label="Cart"
          // Close when a link inside the panel (e.g. a product) is followed.
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <div className="cart-panel-header">
            <h2 className="cds--type-productive-heading-02">Your cart</h2>
            <button
              type="button"
              className="cds--header__action"
              aria-label="Close cart"
              onClick={() => setOpen(false)}
            >
              <Close size={20} />
            </button>
          </div>
          {children}
        </div>
      </HeaderPanel>
    </div>
  );
}

import React from 'react';

/* Tombol hamburger bermorph: tiga garis menyatu dan berputar menjadi X.
   Dipakai di hero full screen, topbar shell, dan bottom nav mobile. */
export function HamburgerButton({ open, onClick, label, testId, className = '' }: {
  open: boolean;
  onClick: () => void;
  label: string;
  testId?: string;
  className?: string;
}) {
  return (
    <button type="button" className={`hamburger-btn${open ? ' open' : ''} ${className}`}
      aria-label={label} aria-expanded={open} aria-haspopup="true"
      data-testid={testId} onClick={onClick}>
      <span className="hb-line hb-top" aria-hidden />
      <span className="hb-line hb-mid" aria-hidden />
      <span className="hb-line hb-bot" aria-hidden />
    </button>
  );
}

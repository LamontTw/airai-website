'use client';

import { useId, useRef, useState } from 'react';
import styles from './studio.module.css';

type Props = {
  title: string;
  src: string;
  label: string;
  closeLabel: string;
  downloadLabel: string;
};

export function ProductFilm({ title, src, label, closeLabel, downloadLabel }: Props) {
  const titleId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function showFilm() {
    const el = dialog.current;
    if (!el || el.open) return;
    setOpen(true);
    el.showModal();
  }

  function onClose() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <>
      <button ref={trigger} className={styles.filmTrigger} onClick={showFilm}
        aria-label={title + ' · ' + label} aria-haspopup="dialog" type="button">
        <span className={styles.playIcon} aria-hidden="true">▶</span>
        <span>{label}</span><span className={styles.filmDuration}>1:00</span>
      </button>
      <dialog ref={dialog} className={styles.filmDialog} onClose={onClose} aria-labelledby={titleId}>
        <div className={styles.filmHeader}>
          <h3 id={titleId}>{title} · {label}</h3>
          <button type="button" className={styles.filmClose} aria-label={closeLabel}
            onClick={() => dialog.current?.close()}>×</button>
        </div>
        {open && (
          <div className={styles.filmBody}>
            <video src={src} className={styles.filmVideo} controls autoPlay playsInline preload="metadata" />
            <a href={src} target="_blank" rel="noopener noreferrer" className={styles.filmFallback}>{downloadLabel} ↗</a>
          </div>
        )}
      </dialog>
    </>
  );
}

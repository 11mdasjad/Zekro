'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { InstallationImage } from '@/lib/installation-gallery';
import './installation-gallery.css';

export function InstallationGallery({ images, title }: { images: InstallationImage[]; title: string }) {
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const isOpen = active !== null;
  const current = active === null ? null : images[active];

  useEffect(() => {
    if (!isOpen) return;
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
      trigger.current?.focus();
    };
  }, [isOpen]);

  function move(direction: number) {
    setActive(index => index === null ? null : (index + direction + images.length) % images.length);
  }

  return <section id="installation-gallery" className="section installation-section" aria-labelledby="installation-heading">
    <div className="installation-heading">
      <div>
        <p className="eyebrow">Spaces & possibilities</p>
        <h2 id="installation-heading">{title} in real spaces.</h2>
        <p className="muted">Explore different settings, opening styles and design details. Select a photograph for a closer look.</p>
      </div>
      <span className="installation-count">{images.length} references</span>
    </div>
    <p className="installation-context">Independent design references, credited to their original sources. These photographs are not ZEKRO project installations; materials and configurations vary by reference.</p>
    <div className="installation-grid">
      {images.map((photo, index) => <figure className="installation-card" key={photo.id}>
        <button className="installation-photo" onClick={event => { trigger.current = event.currentTarget; setActive(index); }} aria-label={'Enlarge: ' + photo.title} aria-haspopup="dialog">
          <img src={photo.src} alt={photo.alt} width={1200} height={800} loading="lazy" decoding="async" />
          <span className="installation-expand" aria-hidden="true"><Expand size={19} /></span>
        </button>
        <figcaption>
          <h3>{photo.title}</h3>
          <a href={photo.sourceUrl} target="_blank" rel="noreferrer">Source: {photo.sourceName}</a>
          {photo.licenseUrl && <p className="installation-credit">{photo.credit} · <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a></p>}
        </figcaption>
      </figure>)}
    </div>
    <dialog ref={dialog} className="installation-dialog" aria-labelledby="installation-image-title"
      onCancel={event => { event.preventDefault(); setActive(null); }}
      onClose={() => setActive(null)}
      onClick={event => { if (event.target === event.currentTarget) setActive(null); }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
        if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
      }}>
      {current && <div className="installation-dialog-content">
        <button className="installation-close" onClick={() => setActive(null)} aria-label="Close photograph" autoFocus><X size={22} /></button>
        <div className="installation-large-image"><img src={current.src} alt={current.alt} /></div>
        <div className="installation-dialog-caption">
          <button className="installation-step" aria-label="Previous photograph" onClick={() => move(-1)}><ChevronLeft /></button>
          <div aria-live="polite" aria-atomic="true">
            <p className="installation-position">{(active ?? 0) + 1} / {images.length} · {title}</p>
            <h3 id="installation-image-title">{current.title}</h3>
            <p>{current.credit} · <a href={current.sourceUrl} target="_blank" rel="noreferrer">View original source</a>
              {current.licenseUrl && <> · <a href={current.licenseUrl} target="_blank" rel="noreferrer">{current.license}</a></>}
            </p>
            <p className="installation-position">Image resized for this reference gallery.</p>
          </div>
          <button className="installation-step" aria-label="Next photograph" onClick={() => move(1)}><ChevronRight /></button>
        </div>
      </div>}
    </dialog>
  </section>;
}

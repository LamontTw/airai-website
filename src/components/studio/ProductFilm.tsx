'use client';

import { useEffect, useId, useRef, useState } from 'react';
import styles from './studio.module.css';

const ArrowIcon = () => <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const PlayIcon = () => <svg aria-hidden="true" width="11" height="11" viewBox="0 0 12 12" fill="currentColor"><path d="M2 1 11 6 2 11Z" /></svg>;

type Product = {
  id: string; index: string; brand: string; title: string; line: string; description: string;
  poster: string; posterLarge?: string; widePoster: string; posterAvif?: string; posterAvifLarge?: string; widePosterAvif?: string; widePosterAvifSmall?: string; widePosterAvifWidth?: number; matchedPoster?: boolean; screeningAspect?: 'wide' | 'portrait'; ambient: string; wideAmbient: string; film: string; filmTitle: string;
  visit: string; url: string; task: string; taskUrl: string;
};
type Props = {
  product: Product; chapterLabel: string; filmLabel: string; closeLabel: string;
  fallbackLabel: string; pauseLabel: string; playLabel: string; secondsLabel: string;
};

export function CinemaChapter({ product, chapterLabel, filmLabel, closeLabel, fallbackLabel, pauseLabel, playLabel, secondsLabel }: Props) {
  const titleId = useId();
  const section = useRef<HTMLElement>(null);
  const ambientVideo = useRef<HTMLVideoElement>(null);
  const posterImage = useRef<HTMLImageElement>(null);
  const fullVideo = useRef<HTMLVideoElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);
  const [near, setNear] = useState(product.index === '01');
  const [posterReady, setPosterReady] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [allowMotion, setAllowMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const [requestedMotion, setRequestedMotion] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [started, setStarted] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [full, setFull] = useState(false);
  const [wide, setWide] = useState(false);
  const [networkAllowsMotion, setNetworkAllowsMotion] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 900px) and (orientation: landscape)');
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean; effectiveType?: string; downlink?: number } }).connection;
    const updateMotion = () => {
      setAllowMotion(!motion.matches && !connection?.saveData);
      // Unknown connection quality is not a reason to auto-download a mobile video.
      const type = connection?.effectiveType;
      const rate = connection?.downlink;
      const desktopOkay = !type || type === '4g';
      setNetworkAllowsMotion(desktop.matches
        ? desktopOkay && (rate === undefined || rate >= 2.5)
        : type === '4g' && rate !== undefined && rate >= 5);
    };
    const updateWide = () => { setWide(desktop.matches); updateMotion(); };
    const updatePage = () => setPageVisible(document.visibilityState === 'visible');
    updateMotion(); updateWide(); updatePage();
    motion.addEventListener('change', updateMotion);
    connection?.addEventListener('change', updateMotion);
    desktop.addEventListener('change', updateWide);
    document.addEventListener('visibilitychange', updatePage);
    const observer = new IntersectionObserver((entries) => {
      setVisible(entries[0]?.intersectionRatio >= 0.55);
    }, { threshold: [0, 0.55, 1] });
    const nearObserver = new IntersectionObserver(entries => {
      if ((entries[0]?.intersectionRatio || 0) >= 0.05) {
        setNear(true);
        nearObserver.disconnect();
      }
    }, { threshold: 0.05 });
    if (section.current) { observer.observe(section.current); nearObserver.observe(section.current); }
    return () => {
      observer.disconnect(); nearObserver.disconnect(); motion.removeEventListener('change', updateMotion);
      desktop.removeEventListener('change', updateWide);
      document.removeEventListener('visibilitychange', updatePage);
      connection?.removeEventListener('change', updateMotion);
    };
  }, []);

  // Only the native, first-frame-matched Ask101 render is eligible for desktop autoplay.
  // On mobile it plays automatically only on a known, adequate connection.
  const permitted = (allowMotion && (product.matchedPoster ? networkAllowsMotion : !wide)) || requestedMotion;
  const shouldPlay = permitted && visible && pageVisible && !paused && !full;
  const ambientSrc = wide && product.wideAmbient ? product.wideAmbient : product.ambient;

  // The high-priority poster paints first. Do not contend with its initial network request.
  useEffect(() => {
    if (near && posterImage.current?.complete) setPosterReady(true);
  }, [near]);
  useEffect(() => {
    if (!shouldPlay || (!posterReady && !requestedMotion)) return;
    let frame2 = 0;
    let timer = 0;
    const frame1 = requestAnimationFrame(() => {
      frame2 = requestAnimationFrame(() => {
        // Paint the sharp poster first, then defer automatic native motion.
        if (product.matchedPoster && !requestedMotion) timer = window.setTimeout(() => setLoaded(true), 750);
        else setLoaded(true);
      });
    });
    return () => { cancelAnimationFrame(frame1); if (frame2) cancelAnimationFrame(frame2); if (timer) window.clearTimeout(timer); };
  }, [shouldPlay, posterReady, requestedMotion, product.matchedPoster]);
  useEffect(() => {
    setStarted(false);
  }, [ambientSrc, loaded]);
  useEffect(() => {
    const video = ambientVideo.current;
    if (!video) return;
    if (shouldPlay) {
      video.muted = true;
      video.play().catch(() => { setStarted(false); setAutoplayBlocked(true); });
    } else video.pause();
  }, [shouldPlay, loaded, ambientSrc]);
  useEffect(() => {
    if (!visible || !pageVisible) fullVideo.current?.pause();
  }, [visible, pageVisible]);

  function openFilm() {
    ambientVideo.current?.pause();
    setFull(true);
    section.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  function closeFilm() {
    fullVideo.current?.pause();
    setStarted(false);
    setFull(false);
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }
  useEffect(() => {
    if (full) close.current?.focus({ preventScroll: true });
  }, [full]);

  function toggleAmbient() {
    if (autoplayBlocked && ambientVideo.current) {
      setAutoplayBlocked(false);
      ambientVideo.current.play().catch(() => setAutoplayBlocked(true));
      return;
    }
    if (!permitted) { setRequestedMotion(true); setPaused(false); }
    else { if (wide && !paused) setStarted(false); setPaused(p => !p); }
  }

  return (
    <article id={product.id} ref={section}
      className={`${styles.chapter} ${product.id === 'tarotell' ? styles.tarotChapter : styles.askChapter}`}
      aria-labelledby={titleId} onKeyDown={e => { if (e.key === 'Escape' && full) closeFilm(); }}>
      {/* The poster is always present. Ambient media is silent and only mounted once the chapter enters view. */}
      <div className={styles.cinemaBackdrop} aria-hidden="true">
        {near && (
          <picture className={`${styles.posterFrame} ${wide && allowMotion && !product.matchedPoster && !started && !full ? styles.posterMotion : ''}`}>
            {product.widePosterAvif && <source media="(min-width: 900px) and (orientation: landscape)" type="image/avif" srcSet={product.widePosterAvifSmall ? `${product.widePosterAvifSmall} 1440w, ${product.widePosterAvif} ${product.widePosterAvifWidth || 1672}w` : product.widePosterAvif} sizes="100vw" />}
            <source media="(min-width: 900px) and (orientation: landscape)" type="image/webp" srcSet={product.widePoster} />
            {product.posterAvif && <source type="image/avif" srcSet={product.posterAvifLarge ? `${product.posterAvif} 720w, ${product.posterAvifLarge} 1080w` : product.posterAvif} sizes="100vw" />}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img ref={posterImage} className={styles.poster} src={product.poster} srcSet={product.posterLarge ? `${product.poster} 720w, ${product.posterLarge} 1080w` : undefined} sizes={product.posterLarge ? "100vw" : undefined} alt="" loading="eager"
              fetchPriority={product.index === '01' ? 'high' : 'low'}
              onLoad={() => setPosterReady(true)} onError={() => setPosterReady(true)} />
          </picture>
        )}
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.poster} src={product.poster} alt="" />
        </noscript>
        {loaded && permitted && !full && (
          <video ref={ambientVideo} key={ambientSrc} src={ambientSrc}
            className={`${styles.ambientVideo} ${started ? styles.ambientReady : ''}`}
            muted loop playsInline preload="none" tabIndex={-1}
            data-ambient={product.id} onPlaying={() => { setStarted(true); setAutoplayBlocked(false); }} onError={() => setStarted(false)} />
        )}
      </div>
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.chapterCopy} hidden={full}>
        <p className={styles.kicker}><span aria-hidden="true" />{product.index} / {chapterLabel}</p>
        <h2 id={titleId} className={styles.chapterTitle}>{product.brand}<span className={styles.srOnly}>{product.title !== product.brand ? ' ' + product.title.replace(product.brand, '').trim() : ''}</span></h2>
        <p className={styles.chapterLine}>{product.line}</p>
        <div className={styles.chapterActions}>
          <a href={product.url} className={styles.visit}>{product.visit} <ArrowIcon /></a>
          <button type="button" ref={trigger} className={styles.filmTrigger} onClick={openFilm}
            aria-label={product.title + ' · ' + filmLabel} aria-expanded={full}>
            <span className={styles.playIcon}><PlayIcon /></span>{filmLabel}<span className={styles.filmDuration}>· {secondsLabel}</span>
          </button>
        </div>
        <p className={styles.srOnly}>{product.description}</p>
      </div>
      {!full && (
        <div className={styles.filmMeta}>
          <div><p>{product.filmTitle}</p><span>BRAND FILM / {product.index}</span></div>
          <button type="button" className={styles.ambientToggle} aria-label={shouldPlay && !autoplayBlocked ? pauseLabel : playLabel}
            title={shouldPlay && !autoplayBlocked ? pauseLabel : playLabel}
            onClick={toggleAmbient}>{shouldPlay && !autoplayBlocked ? <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="3" y="2" width="2.8" height="10" rx=".5"/><rect x="8.2" y="2" width="2.8" height="10" rx=".5"/></svg> : <PlayIcon />}</button>
        </div>
      )}
      {full && (
        <div className={styles.screening} data-screening={product.id} role="region" aria-label={product.title + ' · ' + filmLabel}>
          <div className={styles.screeningTop}>
            <p>{product.filmTitle} <span>· {secondsLabel}</span></p>
            <button ref={close} type="button" onClick={closeFilm} className={styles.filmClose} aria-label={closeLabel}>× <span>{closeLabel}</span></button>
          </div>
          <video key={product.film} ref={fullVideo} data-full-film={product.id}
            src={product.film} className={`${styles.fullVideo} ${product.screeningAspect === 'wide' ? styles.fullVideoWide : ''}`} controls autoPlay playsInline preload="metadata" />
          <a href={product.film} target="_blank" rel="noopener noreferrer" className={styles.filmFallback}>{fallbackLabel} <ArrowIcon /></a>
        </div>
      )}
    </article>
  );
}

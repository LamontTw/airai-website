'use client';

import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import styles from './studio.module.css';

type Panel = {
  id: string; brand: string; line: string; url: string; visit: string;
  poster: string; posterAvif?: string; posterAvifLarge?: string; widePoster: string;
  widePosterAvif: string; widePosterAvifSmall: string; widePosterAvifWidth: number;
  ambient: string; wideAmbient: string;
};
type Props = {
  products: Panel[]; headline: string; intro: string; label: string; switchLabel: string;
  pauseLabel: string; resumeLabel: string; scrollLabel: string;
  locale: string;
};

const Arrow = () => <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>;

export default function ProductStage({products,headline,intro,label,switchLabel,pauseLabel,resumeLabel,scrollLabel,locale}: Props) {
  const rail = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const mouse = useRef<{x:number;left:number;active:boolean}|null>(null);
  const [active,setActive] = useState(0);
  const [seen,setSeen] = useState([true,false]);
  const [ready,setReady] = useState([false,false]);
  const [visible,setVisible] = useState(false);
  const [wide,setWide] = useState(false);
  const [allow,setAllow] = useState(false);
  const [pageVisible,setPageVisible] = useState(true);
  const [reduce,setReduce] = useState(false);
  const [paused,setPaused] = useState(false);
  const [loaded,setLoaded] = useState<number|null>(null);
  const [started,setStarted] = useState<number|null>(null);
  const videos = useRef<(HTMLVideoElement|null)[]>([]);

  function show(index: number) {
    if (!rail.current) return;
    index = Math.max(0, Math.min(products.length-1,index));
    setSeen(s => s.map((v,i)=>v||i===index));
    rail.current.scrollTo({left:rail.current.clientWidth*index,behavior:reduce?'instant':'smooth'});
    setActive(index);
  }
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const display = window.matchMedia('(min-width: 900px) and (orientation: landscape)');
    const connection = (navigator as Navigator & {connection?:EventTarget & {saveData?:boolean; effectiveType?:string; downlink?:number}}).connection;
    const update = () => {
      setReduce(motion.matches);
      setWide(display.matches);
      const rate=connection?.downlink, type=connection?.effectiveType;
      setAllow(!motion.matches && !connection?.saveData && (display.matches
        ? (!type || type==='4g') && (rate === undefined || rate>=2.5)
        : type==='4g' && rate!==undefined && rate>=5));
    };
    const updatePage=()=>setPageVisible(document.visibilityState==='visible');
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.intersectionRatio>=.55),{threshold:[0,.55,1]});
    if(section.current)observer.observe(section.current);
    update();updatePage();
    motion.addEventListener('change',update);display.addEventListener('change',update);
    connection?.addEventListener('change',update);document.addEventListener('visibilitychange',updatePage);
    const restoreHash=()=>{
      const idx=products.findIndex(p=>'#'+p.id===window.location.hash);
      if(idx>=0 && rail.current){
        setSeen(s=>s.map((v,i)=>v||i===idx));
        rail.current.scrollLeft=rail.current.clientWidth*idx;setActive(idx);
      }
    };
    restoreHash();window.addEventListener('hashchange',restoreHash);
    return()=>{observer.disconnect();motion.removeEventListener('change',update);display.removeEventListener('change',update);connection?.removeEventListener('change',update);document.removeEventListener('visibilitychange',updatePage);window.removeEventListener('hashchange',restoreHash);};
  // Product order is static for this page.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);
  // Keep a sharp first frame on screen before the active video starts downloading.
  useEffect(()=>{
    if(!allow || !visible || !pageVisible || paused || !ready[active]){
      setLoaded(null);setStarted(null);return;
    }
    const timer=window.setTimeout(()=>setLoaded(active),700);
    return()=>window.clearTimeout(timer);
  },[active,allow,visible,pageVisible,paused,ready]);
  useEffect(()=>{
    setStarted(null);
    videos.current.forEach((v,i)=>{
      if(!v)return;
      if(i!==active || i!==loaded || !allow || !visible || !pageVisible || paused)v.pause();
      else {v.muted=true;v.play().catch(()=>setStarted(null));}
    });
  },[active,loaded,allow,visible,pageVisible,paused,wide]);
  // Load only the next poster, after the first one has painted (never the other video).
  useEffect(()=>{
    if(!ready[0]||!allow||seen[1])return;
    const timer=window.setTimeout(()=>setSeen([true,true]),1400);
    return()=>window.clearTimeout(timer);
  },[ready,allow,seen]);
  function onScroll(){
    if(!rail.current)return;
    const position=rail.current.scrollLeft / rail.current.clientWidth;
    const idx=Math.max(0,Math.min(products.length-1,Math.round(position)));
    setSeen(s=>!s[1]&&position>.015?[s[0],true]:s);
    setActive(idx);
  }
  function keyHandler(e:KeyboardEvent<HTMLDivElement>){
    if(e.target!==e.currentTarget)return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();show(active+(e.key==='ArrowRight'?1:-1));
    }
  }
  function dragStart(e:PointerEvent<HTMLDivElement>){
    if(e.pointerType!=='mouse'||e.button!==0)return;
    const el=rail.current;if(!el)return;
    mouse.current={x:e.clientX,left:el.scrollLeft,active:false};
  }
  function dragMove(e:PointerEvent<HTMLDivElement>){
    const state=mouse.current,el=rail.current;if(!state||!el)return;
    const delta=e.clientX-state.x;
    if(!state.active&&Math.abs(delta)>8){state.active=true;el.setPointerCapture(e.pointerId);el.style.scrollSnapType='none';}
    if(state.active)el.scrollLeft=state.left-delta;
  }
  function dragEnd(e:PointerEvent<HTMLDivElement>){
    const state=mouse.current,el=rail.current;mouse.current=null;if(!state||!el||!state.active)return;
    el.style.scrollSnapType='';
    if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);
    const delta=e.clientX-state.x;
    const origin=Math.round(state.left/el.clientWidth);
    show(Math.abs(delta)>45?origin+(delta<0?1:-1):origin);
  }

  return <section id="products" ref={section} className={styles.stage} aria-label={label}>
    <div ref={rail} className={styles.rail} tabIndex={0} aria-label={switchLabel}
      onScroll={onScroll} onKeyDown={keyHandler} onPointerDown={dragStart} onPointerMove={dragMove} onPointerUp={dragEnd} onPointerCancel={dragEnd} onPointerLeave={()=>{if(mouse.current&&!mouse.current.active)mouse.current=null;}}>
      {products.map((p,i)=><article key={p.id} id={p.id} className={styles.stagePanel} aria-label={p.brand}>
        {seen[i]&&<picture className={styles.stagePoster}>
          <source media="(min-width: 900px) and (orientation: landscape)" type="image/avif" srcSet={p.widePosterAvifSmall+' 1440w, '+p.widePosterAvif+' '+p.widePosterAvifWidth+'w'} sizes="100vw"/>
          <source media="(min-width: 900px) and (orientation: landscape)" type="image/webp" srcSet={p.widePoster}/>
          {p.posterAvif&&<source type="image/avif" srcSet={p.posterAvifLarge?p.posterAvif+' 720w, '+p.posterAvifLarge+' 1080w':p.posterAvif} sizes="100vw"/>}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.stageImage} src={p.poster} alt="" fetchPriority={i===0?'high':'low'} loading="eager" draggable={false}
            ref={el=>{if(el?.complete&&el.naturalWidth)setReady(s=>s[i]?s:s.map((v,j)=>v||i===j));}}
            onLoad={()=>setReady(s=>s[i]?s:s.map((v,j)=>v||i===j))}/>
        </picture>}
        {loaded===i&&active===i&&allow&&visible&&pageVisible&&!paused&&
          <video aria-hidden="true" ref={v=>{videos.current[i]=v;}} key={wide?p.wideAmbient:p.ambient}
            className={styles.stageVideo+' '+(started===i?styles.stageVideoReady:'')}
            data-ambient={p.id} src={wide?p.wideAmbient:p.ambient} muted loop playsInline preload="metadata" tabIndex={-1}
            onPlaying={()=>setStarted(i)} onError={()=>setStarted(null)}/>}
      </article>)}
    </div>
    <div className={styles.stageScrim} aria-hidden="true"/>
    <div className={styles.stageCopy}>
      <p className={styles.stageEyebrow}>AIRAI <span aria-hidden="true">/</span> {locale==='zh'?'自有 AI 數位產品':locale==='ja'?'AIデジタルプロダクト':'AI PRODUCT DEVELOPMENT'}</p>
      <h1>{locale==='zh' ? <>{headline.split('，')[0]}，<br/>{headline.split('，')[1]}</> : headline}</h1>
      <p className={styles.stageIntro}>{intro}</p>
      <div className={styles.stageEntries}>
        {products.map((p,i)=><a href={p.url} key={p.id} data-featured={i===active?'true':'false'}><span>{p.visit}</span><Arrow/></a>)}
      </div>
    </div>
    <div className={styles.stageBottom}>
      <div className={styles.stageTabs} role="group" aria-label={switchLabel}>
        {products.map((p,i)=><button key={p.id} type="button" onClick={()=>show(i)} aria-pressed={active===i}><small>0{i+1}</small><span>{p.brand}</span></button>)}
      </div>
      <div className={styles.stageCaption} aria-live="polite"><b>{products[active].brand}</b><span>{products[active].line}</span></div>
      {allow&&(started!==null||paused)&&<button type="button" className={styles.stagePause} onClick={()=>setPaused(v=>!v)} aria-label={paused?resumeLabel:pauseLabel} title={paused?resumeLabel:pauseLabel}>
        {paused?<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 9a4.5 4.5 0 1 1 1.2 3.1M4 9V5m0 4h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>:<svg aria-hidden="true" width="15" height="15" viewBox="0 0 14 14" fill="currentColor"><rect x="3" y="2" width="2.8" height="10" rx=".5"/><rect x="8.2" y="2" width="2.8" height="10" rx=".5"/></svg>}
      </button>}
    </div>
    <a href="#product-details" className={styles.stageDown}>{scrollLabel} <span aria-hidden="true">↓</span></a>
  </section>
}

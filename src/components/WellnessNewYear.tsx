"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const START = Date.parse("2026-12-27T00:00:00-04:00");
const END = Date.parse("2027-01-03T00:00:00-04:00");
const selectors = [".hero-copy", ".hero-visual", ".experience-card--lotus", ".experience-card--stone", ".experience-card--sound", ".experience-card--rest", ".experience-card--body", ".wellness-season-divider--woodland", ".wellness-season-divider--lanterns", ".footer"];
function Stars({ count = 24 }: { count?: number }) {
  return <div className="ny-stars" aria-hidden="true">{Array.from({length:count},(_,i)=><i key={i} style={{left:(3+i*37%94)+"%",top:(8+i*23%84)+"%",animationDelay:-(i%9)*.47+"s",width:2+i%4,height:2+i%4}} />)}</div>;
}
function Fireworks() {
  return <svg className="ny-fireworks" viewBox="0 0 600 300" aria-hidden="true">{[[100,80,65],[490,75,78],[440,235,44],[70,230,32]].map(([x,y,r],j)=><g key={j} className="ny-burst" style={{animationDelay:-j*1.4+"s"}}>{Array.from({length:18},(_,i)=>{const a=i*Math.PI/9;return <line key={i} x1={x+Math.cos(a)*r*.25} y1={y+Math.sin(a)*r*.25} x2={x+Math.cos(a)*r} y2={y+Math.sin(a)*r} strokeWidth="1.3" strokeLinecap="round"/>;})}</g>)}</svg>;
}
function Decoration({index}:{index:number}) {
  if(index===0)return <div className="ny-greeting"><span>Un nuevo comienzo</span><strong>2027</strong><p>Renueva tu equilibrio.</p></div>;
  if(index===1)return <div className="ny-hero-art"><Stars/><Fireworks/></div>;
  if(index>=2&&index<=6)return <div className="ny-card-rail" aria-hidden="true"><Stars count={index===6?28:18}/><span>✦</span><i className="ny-rail-line"/><span>✧</span></div>;
  if(index===7||index===8)return <div className="ny-divider-content"><Stars/><Fireworks/><span>{index===7?"Un nuevo ciclo":"Tiempo para reconectar"}</span><strong>{index===7?"2027":"Renueva tu bienestar"}</strong></div>;
  return <div className="ny-footer"><Stars/><strong>Feliz Año Nuevo 2027</strong><p>Que este nuevo ciclo te encuentre en equilibrio, con tiempo para respirar y volver a tu centro.</p></div>;
}
export function WellnessNewYear(){
  const [targets,setTargets]=useState<{node:HTMLElement;index:number}[]>([]);
  useEffect(()=>{
    let previous:boolean|undefined;
    const sync=()=>{
      const now=Date.now(),active=true || (now>=START&&now<END);
      if(active===previous)return;
      previous=active;
      document.body.classList.toggle("wellness-new-year",active);
      setTargets(active?selectors.flatMap((selector,index)=>{const node=document.querySelector<HTMLElement>(selector);return node?[{node,index}]:[];}):[]);
    };
    sync();
    const timer=window.setInterval(sync,15000);
    window.addEventListener("focus",sync);
    document.addEventListener("visibilitychange",sync);
    return ()=>{window.clearInterval(timer);window.removeEventListener("focus",sync);document.removeEventListener("visibilitychange",sync);document.body.classList.remove("wellness-new-year");};
  },[]);
  return targets.map(({node,index})=>createPortal(<Decoration index={index}/>,node,"new-year-"+index));
}

"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const START = Date.parse("2026-12-01T00:00:00-04:00");
const END = Date.parse("2026-12-27T00:00:00-04:00");

const scenes = [
  ["header", ".site-header .header-content"],
  ["hero", ".hero-visual"],
  ["essence", ".intro-aside .intro-photo"],
  ["lotus", ".experience-card--lotus"],
  ["stone", ".experience-card--stone"],
  ["sound", ".experience-card--sound"],
  ["rest", ".experience-card--rest"],
  ["body", ".experience-card--body"],
  ["pillars", ".pillars .section-heading-row"],
  ["gallery", ".sensory-gallery .section-heading-row"],
  ["woodland-divider", ".wellness-season-divider--woodland"],
  ["lantern-divider", ".wellness-season-divider--lanterns"],
  ["interlude", ".interlude"],
  ["values", ".values-intro"],
  ["questions", ".questions-intro"],
  ["closing", ".closing"],
  ["footer", ".footer"],
] as const;

type Scene = typeof scenes[number][0];
type Target = { scene: Scene; node: HTMLElement };

const particles = Array.from({ length: 24 }, (_, i) => ({
  x: 4 + (i * 37 % 92), y: 8 + (i * 23 % 84),
  size: 2 + i % 4, delay: -(i * 1.7), duration: 8 + i % 7,
}));

const experienceScenes = new Set<Scene>(["lotus", "stone", "sound", "rest", "body"]);

// Keep all seasonal artwork in its own card-header rail, never on the photograph.
function ExperienceGarland({ scene }: { scene: Scene }) {
  const count = scene === "body" ? 24 : 16;
  return <div className={"wellness-season-art wellness-experience-garland wellness-experience-garland--" + scene} aria-hidden="true">
    <div className="wellness-experience-lights">
      <svg viewBox="0 0 1000 40" preserveAspectRatio="none" focusable="false">
        <path d="M0 7 Q125 37 250 7 Q375 37 500 7 Q625 37 750 7 Q875 37 1000 7" />
      </svg>
      {Array.from({length:count}, (_, i) => {
        const x = 2 + i * 96 / (count - 1);
        const t = (x % 25) / 25;
        const y = (7 + 60 * t * (1 - t)) / 40 * 100;
        return <i key={i} className={"wellness-experience-bulb" + (i % 3 === 1 ? " wellness-experience-bulb--amber" : "")}
          style={{left:x+"%",top:y+"%",animationDelay:-(i*1.13%5)+"s",animationDuration:(3.8+i%4*.55)+"s"}} />;
      })}
    </div>
    <span className="wellness-experience-ornament"/>
  </div>;
}

function Ornament({ scene }: { scene: Scene }) {
  if (experienceScenes.has(scene)) return <ExperienceGarland scene={scene}/>;
  if (scene === "footer") return <div className="wellness-holiday-footer shell">
    <div className="wellness-season-art wellness-season-art--footer" aria-hidden="true"/>
    <p>Felices fiestas</p><span>Que esta Navidad encuentres tiempo para respirar, escuchar y volver a tu centro.</span>
  </div>;
  return <div className={"wellness-season-art wellness-season-art--" + scene} aria-hidden="true">
    {scene === "hero" && particles.map((p,i) => <span className="wellness-ember" key={i} style={{left:p.x+"%",top:p.y+"%",width:p.size,height:p.size,animationDelay:p.delay+"s",animationDuration:p.duration+"s"}} />)}
    {scene === "lantern-divider" && <div className="wellness-divider-lights">{[18, 35, 50, 65, 82].map((x,i) => <i key={x} style={{left:x+"%",top:[49,62,50,62,49][i]+"%",animationDelay:-(i*.87)+"s"}} />)}</div>}
    {scene === "interlude" && <div className="wellness-season-ripples"><i/><i/><i/></div>}
    {scene === "closing" && <div className="wellness-season-candle-glow"/>}
  </div>;
}

export function WellnessChristmas() {
  const [active, setActive] = useState(false);
  const [targets, setTargets] = useState<Target[]>([]);
  useEffect(() => {
    const sync = () => {
      const now = Date.now(), enabled = false && now >= START && now < END;
      setActive(enabled);
      document.body.classList.toggle("wellness-christmas", enabled);
    };
    sync();
    const timer = window.setInterval(sync, 15000);
    window.addEventListener("focus", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", sync);
      document.removeEventListener("visibilitychange", sync);
      document.body.classList.remove("wellness-christmas");
    };
  }, []);

  useEffect(() => {
    if (!active) { setTargets([]); return; }
    const nodes = scenes.flatMap(([scene, selector]) => {
      const node = document.querySelector<HTMLElement>(selector);
      return node ? [{ scene, node }] : [];
    });
    setTargets(nodes);
    const pref = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current: HTMLElement | null = null;
    let frame = 0, pulseTimer = 0;
    let point: { node: HTMLElement; x: number; y: number } | null = null;
    let pulse: HTMLElement | null = null;
    const reset = (node: HTMLElement) => {
      node.style.removeProperty("--season-x");
      node.style.removeProperty("--season-y");
      node.style.removeProperty("--season-angle");
      delete node.dataset.seasonHover;
    };
    const leave = () => { if (current) reset(current); current = null; point = null; };
    const find = (target: EventTarget | null) =>
      target instanceof Element ? nodes.find(({node}) => node.contains(target))?.node ?? null : null;
    const flush = () => {
      frame = 0;
      if (!point || point.node !== current || pref.matches) return;
      const { node, x, y } = point, rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dx = Math.max(-1,Math.min(1,(x-rect.left)/rect.width*2-1));
      const dy = Math.max(-1,Math.min(1,(y-rect.top)/rect.height*2-1));
      node.style.setProperty("--season-x",dx*7+"px");
      node.style.setProperty("--season-y",dy*5+"px");
      node.style.setProperty("--season-angle",dx*4+"deg");
      node.dataset.seasonHover = "true";
    };
    const move = (event: PointerEvent) => {
      if (pref.matches || event.pointerType === "touch") return;
      const node = find(event.target);
      if (node !== current) { leave(); current = node; }
      if (!node) return;
      point = {node,x:event.clientX,y:event.clientY};
      if (!frame) frame = requestAnimationFrame(flush);
    };
    const out = (event: PointerEvent) => {
      if (current && find(event.relatedTarget) !== current) leave();
    };
    const clearPulse = () => {
      if (pulse) delete pulse.dataset.seasonPulse;
      pulse = null; window.clearTimeout(pulseTimer);
    };
    const tap = (event: PointerEvent) => {
      if (pref.matches || event.button !== 0) return;
      const node = find(event.target); if (!node) return;
      clearPulse(); pulse = node; node.dataset.seasonPulse = "true";
      pulseTimer = window.setTimeout(clearPulse, 900);
    };
    const motionChange = () => { if (pref.matches) { leave(); clearPulse(); } };
    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(entries => {
      for (const entry of entries) (entry.target as HTMLElement).dataset.seasonVisible = entry.isIntersecting ? "true" : "false";
    },{rootMargin:"50px"}) : null;
    nodes.forEach(({node})=>observer?.observe(node));
    document.addEventListener("pointermove",move,{passive:true});
    document.addEventListener("pointerout",out,{passive:true});
    document.addEventListener("pointerdown",tap,{passive:true});
    window.addEventListener("blur",leave);
    pref.addEventListener("change",motionChange);
    return () => {
      observer?.disconnect(); cancelAnimationFrame(frame); leave(); clearPulse();
      nodes.forEach(({node})=>{reset(node);delete node.dataset.seasonVisible;});
      document.removeEventListener("pointermove",move);
      document.removeEventListener("pointerout",out);
      document.removeEventListener("pointerdown",tap);
      window.removeEventListener("blur",leave);
      pref.removeEventListener("change",motionChange);
    };
  },[active]);

  return active ? targets.map(({scene,node})=>createPortal(<Ornament scene={scene}/>,node,scene)) : null;
}

"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const START = Date.parse("2026-12-27T00:00:00-04:00");
const END = Date.parse("2027-01-03T00:00:00-04:00");
// Preview branch only. Disable before merging to main.
const PREVIEW = true;

const scenes = [
  ["header", ".site-header"],
  ["hero-back", ".hero"],
  ["greeting", ".hero-copy"],
  ["hero-front", ".hero-visual"],
  ["card", ".experience-card"],
  ["edge", ".intro, .experiences, .pillars, .sensory-gallery, .values, .questions"],
  ["pillar", ".pillar-card"],
  ["divider-year", ".wellness-season-divider--woodland"],
  ["divider-wish", ".wellness-season-divider--lanterns"],
  ["dark", ".interlude, .closing"],
  ["footer", ".footer"],
] as const;

type Scene = typeof scenes[number][0];
type Target = { scene: Scene; node: HTMLElement; index: number; key: string };

function Sparks({ count = 24, confetti = false }: { count?: number; confetti?: boolean }) {
  return (
    <div className="ny-sparks" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const size = i % 7 === 0 ? 12 : i % 5 === 0 ? 7 : 2 + i % 4;
        const kind = confetti && i % 4 === 1 ? "foil" : i % 5 === 0 ? "star" : "light";
        return <i key={i} className={"ny-spark ny-spark--" + kind} style={{
          left: (3 + i * 37 % 94) + "%",
          top: (5 + i * 29 % 90) + "%",
          width: size,
          height: kind === "foil" ? size * 2.5 : size,
          rotate: (i * 31 % 180) + "deg",
          animationDelay: -(i * .73 % 8) + "s",
          animationDuration: (3.5 + i % 5 * .65) + "s",
        }} />;
      })}
    </div>
  );
}

function Burst({ side }: { side: "left" | "right" | "small" }) {
  return <span className={"ny-burst ny-burst--" + side} aria-hidden="true"><i/><b/></span>;
}

function Star({ className = "" }: { className?: string }) {
  return <span className={"ny-metal-star " + className} aria-hidden="true"/>;
}

function Corner({ side }: { side: "left" | "right" }) {
  return <div className={"ny-corner ny-corner--" + side} aria-hidden="true">
    <span className="ny-corner-illustration"/>
    <Sparks count={13} confetti/>
  </div>;
}

function Lights({ count }: { count: number }) {
  return <div className="ny-lights" aria-hidden="true">
    {Array.from({length:count},(_,i)=><i key={i} style={{
      left: (i+.5)/count*100+"%",
      animationDelay: -(i*.37%4)+"s",
      animationDuration: (3.5+i%4*.5)+"s",
    }}/>)}
  </div>;
}

function CardDecoration({ index }: { index: number }) {
  return <div className="ny-card-ornaments" aria-hidden="true">
    <div className="ny-card-rail">
      <Sparks count={18} confetti/><Lights count={index===4?30:18}/>
      <span className="ny-rail-line"/>
      <Star className="ny-rail-star"/><Star className="ny-rail-star-alt"/>
      <span className="ny-rail-center"><i/><Star/><i/></span>
    </div>
    <span className="ny-card-corner ny-card-corner--left"/><span className="ny-card-corner ny-card-corner--right"/>
  </div>;
}

function EdgeArt() {
  return <div className="ny-edge-art" aria-hidden="true">
    <div className="ny-edge ny-edge--left"><Sparks count={16} confetti/><Star/><Burst side="left"/></div>
    <div className="ny-edge ny-edge--right"><Sparks count={16} confetti/><Star/><Burst side="right"/></div>
  </div>;
}

function Decoration({ scene, index }: { scene: Scene; index: number }) {
  switch (scene) {
    case "header":
      return <div className="ny-header-art" aria-hidden="true"><Lights count={36}/><Star/><Star/></div>;
    case "hero-back":
      return <div className="ny-hero-back" aria-hidden="true"><Sparks count={48} confetti/><Burst side="left"/><Burst side="right"/><Burst side="small"/><i className="ny-halo"/></div>;
    case "greeting":
      return <div className="ny-greeting"><div className="ny-greeting-copy"><span>Un nuevo comienzo</span><strong>2027</strong><p>Renueva tu equilibrio.</p></div><div className="ny-greeting-art" aria-hidden="true"><Star/><Star/><Sparks count={12} confetti/></div></div>;
    case "hero-front":
      return <div className="ny-hero-art" aria-hidden="true"><Corner side="left"/><Corner side="right"/><Star className="ny-frame-star"/><i className="ny-frame-line"/></div>;
    case "card":
      return <CardDecoration index={index}/>;
    case "edge":
      return <EdgeArt/>;
    case "pillar":
      return <div className="ny-pillar-art" aria-hidden="true"><Burst side="small"/><Star/><Sparks count={10} confetti/></div>;
    case "divider-year":
    case "divider-wish":
      return <div className="ny-divider-content">
        <Sparks count={42} confetti/><Burst side="left"/><Burst side="right"/><Corner side="left"/><Corner side="right"/>
        <div className="ny-divider-copy"><span>{scene==="divider-year"?"Un nuevo ciclo":"Tiempo para reconectar"}</span><strong>{scene==="divider-year"?"2027":"Renueva tu bienestar"}</strong></div>
      </div>;
    case "dark":
      return <div className="ny-dark-art" aria-hidden="true"><Sparks count={38} confetti/><Burst side="left"/><Burst side="right"/><Corner side="left"/><Corner side="right"/></div>;
    case "footer":
      return <div className="ny-footer"><Sparks count={25} confetti/><Burst side="left"/><Burst side="right"/><strong>Feliz Año Nuevo 2027</strong><p>Que este nuevo ciclo te encuentre en equilibrio, con tiempo para respirar y volver a tu centro.</p></div>;
  }
}

export function WellnessNewYear() {
  const [active, setActive] = useState(false);
  const [targets, setTargets] = useState<Target[]>([]);

  useEffect(() => {
    const sync = () => {
      const now = Date.now();
      const enabled = PREVIEW || (now >= START && now < END);
      document.body.classList.toggle("wellness-new-year", enabled);
      setActive(enabled);
    };
    sync();
    const timer = window.setInterval(sync, 15000);
    window.addEventListener("focus", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", sync);
      document.removeEventListener("visibilitychange", sync);
      document.body.classList.remove("wellness-new-year");
    };
  }, []);

  useEffect(() => {
    if (!active) { setTargets([]); return; }
    const nodes = scenes.flatMap(([scene, selector]) =>
      Array.from(document.querySelectorAll<HTMLElement>(selector), (node, index) => ({
        scene, node, index, key: scene + "-" + index,
      }))
    );
    setTargets(nodes);
    // Keep animation work limited to visible sections.
    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        (entry.target as HTMLElement).dataset.nyVisible = String(entry.isIntersecting);
      });
    }, { rootMargin: "100px" }) : null;
    nodes.forEach(({node}) => observer?.observe(node));
    // Local pointer parallax and a brief celebration on deliberate activation.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const unique = [...new Set(nodes.map(({node}) => node))];
    const cleanups = unique.map(node => {
      let frame = 0, timer = 0;
      let x = 0, y = 0;
      const move = (event: PointerEvent) => {
        if (reduced.matches || event.pointerType !== "mouse") return;
        const rect = node.getBoundingClientRect();
        x = Math.max(-1, Math.min(1, (event.clientX - rect.left) / Math.max(rect.width, 1) * 2 - 1));
        y = Math.max(-1, Math.min(1, (event.clientY - rect.top) / Math.max(rect.height, 1) * 2 - 1));
        if (!frame) frame = window.requestAnimationFrame(() => {
          frame = 0;
          node.style.setProperty("--ny-x", x.toFixed(3));
          node.style.setProperty("--ny-y", y.toFixed(3));
        });
      };
      const leave = () => {
        window.cancelAnimationFrame(frame); frame = 0;
        node.style.removeProperty("--ny-x"); node.style.removeProperty("--ny-y");
      };
      const pulse = (event: MouseEvent) => {
        if (reduced.matches || !(event.target instanceof Element)) return;
        // Only the closest decorated container reacts; no duplicate ancestor bursts.
        if (unique.some(n => n !== node && node.contains(n) && n.contains(event.target as Node))) return;
        node.dataset.nyPulse = "true";
        window.clearTimeout(timer);
        timer = window.setTimeout(() => { delete node.dataset.nyPulse; }, 850);
      };
      node.addEventListener("pointermove", move, { passive: true });
      node.addEventListener("pointerleave", leave);
      node.addEventListener("click", pulse);
      return () => {
        leave(); window.clearTimeout(timer); delete node.dataset.nyPulse;
        node.removeEventListener("pointermove", move);
        node.removeEventListener("pointerleave", leave);
        node.removeEventListener("click", pulse);
      };
    });
    return () => {
      cleanups.forEach(cleanup => cleanup());
      observer?.disconnect();
      nodes.forEach(({node}) => { delete node.dataset.nyVisible; });
    };
  }, [active]);

  return active ? targets.map(({node, scene, index, key}) =>
    createPortal(<Decoration scene={scene} index={index}/>, node, key)
  ) : null;
}

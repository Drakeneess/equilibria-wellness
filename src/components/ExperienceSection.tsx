import { experiences, type Experience } from "@/data/experiences";
import { brand } from "@/data/site";

function ExperienceMotif({ motif }: { motif: Experience["motif"] }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {motif === "lotus" && <><path d="M60 92C31 90 17 70 16 46c20 4 37 17 44 46Zm0 0c29-2 43-22 44-46-20 4-37 17-44 46Z"/><path d="M60 92C39 66 40 41 60 22c20 19 21 44 0 70Z"/><path d="M27 98h66"/></>}
      {motif === "stone" && <><ellipse cx="60" cy="91" rx="42" ry="12"/><ellipse cx="60" cy="68" rx="31" ry="11"/><ellipse cx="60" cy="47" rx="20" ry="10"/><path d="M45 24q-6-7 1-15M60 24q-6-7 1-15M75 24q-6-7 1-15"/></>}
      {motif === "sound" && <><circle cx="60" cy="57" r="39"/><circle cx="60" cy="57" r="29"/><circle cx="60" cy="57" r="13"/><path d="M22 106h76M21 18h78M21 18v88M99 18v88"/><path d="m81 37 22-18"/></>}
      {motif === "rest" && <><path d="M79 22a40 40 0 1 0 20 64A43 43 0 0 1 79 22Z"/><path d="M91 30v18m-9-9h18M106 56v12m-6-6h12"/><path d="M24 104h72"/></>}
      {motif === "body" && <><circle cx="60" cy="27" r="11"/><path d="M60 40c-17 0-28 14-28 31m28-31c17 0 28 14 28 31M60 42v57M37 55l-12 26M83 55l12 26M44 76l-10 29M76 76l10 29"/><path d="M45 57q15 13 30 0M43 68q17 13 34 0M43 79q17 13 34 0"/></>}
    </svg>
  );
}

function ExperienceCard({ item, number }: { item: Experience; number: number }) {
  return (
    <article className={`experience-card experience-card--${item.motif}`} id={item.id}>
      <div className="experience-art">
        <span className="experience-number">{String(number).padStart(2, "0")}</span>
        <div className="experience-orbit" aria-hidden="true" />
        <ExperienceMotif motif={item.motif} />
        <span className="experience-duration"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg>{item.duration} min</span>
      </div>
      <div className="experience-body">
        <p className="eyebrow">{item.subtitle}</p>
        <h3>{item.name}</h3>
        <p className="experience-description">{item.description}</p>
        <details className="experience-details">
          <summary>Qué incluye <span aria-hidden="true">+</span></summary>
          <ul>{item.includes.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </details>
      </div>
    </article>
  );
}

export function ExperienceSection() {
  const signature = experiences.filter((item) => item.category === "signature");
  const therapeutic = experiences.filter((item) => item.category === "therapeutic");
  return (
    <section className="experiences section-light" id="experiencias" aria-labelledby="experiences-title">
      <div className="shell">
        <div className="section-heading-row experience-heading">
          <div><div className="eyebrow">02 / NUESTRAS EXPERIENCIAS</div><h2 className="section-title" id="experiences-title">Elige tu momento de <em>bienestar.</em></h2></div>
          <p>Cinco experiencias que reúnen el sonido, el cuidado corporal y la presencia.</p>
        </div>
        <div className="experience-category"><span className="experience-category-line"/><h3>Experiencias Signature</h3><span>01 — 04</span></div>
        <div className="experience-grid">
          {signature.map((item, index) => <ExperienceCard key={item.id} item={item} number={index + 1} />)}
        </div>
        <div className="experience-category experience-category--therapeutic"><span className="experience-category-line"/><h3>Experiencias terapéuticas</h3><span>05</span></div>
        <div className="experience-grid experience-grid--therapeutic">
          {therapeutic.map((item, index) => <ExperienceCard key={item.id} item={item} number={signature.length + index + 1} />)}
        </div>
        <div className="experience-note">
          <p>Las prácticas sonoras y de bienestar no sustituyen la atención médica o psicológica. Las técnicas corporales se aplican según la valoración profesional y sus contraindicaciones.</p>
          <a className="experience-contact" href={brand.institutionUrl} target="_blank" rel="noopener noreferrer">Consultar con Equilibria <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}

import { experiences, type Experience } from "@/data/experiences";
import { wellnessWhatsappUrl } from "@/data/contact";

function ExperienceCard({ item, number }: { item: Experience; number: number }) {
  return (
    <article className={`experience-card experience-card--${item.motif}`} id={item.id}>
      <div className="experience-art experience-art--photo">
        <span className="experience-number">{String(number).padStart(2, "0")}</span>
        <img className="experience-photo" src={`/images/experiences/${item.id}.webp`} alt={`Imagen referencial de ${item.name}: ${item.subtitle}`} loading="lazy" decoding="async" />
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
          <div><div className="eyebrow">02 / NUESTRAS EXPERIENCIAS</div><h2 className="section-title" id="experiences-title">Experiencias de <em>bienestar en La Paz.</em></h2></div>
          <p>Descubre cinco experiencias de bienestar: sesiones con cuencos y gong, masajes con piedras calientes, relajación guiada y cuidado corporal con valoración fisioterapéutica.</p>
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
          <a className="experience-contact" href={wellnessWhatsappUrl} target="_blank" rel="noopener noreferrer">Consultar por WhatsApp <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}

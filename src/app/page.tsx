import { experiences } from "@/data/experiences";
import { WellnessHeader } from "@/components/WellnessHeader";
import { InstitutionSection } from "@/components/InstitutionSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SensoryGallery } from "@/components/SensoryGallery";
import { brand, pillars, principles, faqs } from "@/data/site";
import { wellnessContact, institutionalSocials, wellnessWhatsappUrl } from "@/data/contact";

function RayIcon({ type }: { type: string }) {
  if (type === "sonido") {
    return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M11 31a21 21 0 0 1 42 0M17 31a15 15 0 0 1 30 0M23 31a9 9 0 0 1 18 0"/><path d="M7 38h50M15 45h34M23 52h18"/></svg>;
  }
  if (type === "presencia") {
    return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="23"/><circle cx="32" cy="32" r="13"/><path d="M32 3v13M32 48v13M3 32h13M48 32h13"/></svg>;
  }
  return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 55C14 46 8 32 11 15c16 0 27 11 30 24M32 55C51 45 56 31 53 15 40 15 28 26 24 39"/><path d="M32 55V19"/></svg>;
}

const schema = {"@context":"https://schema.org","@graph":[{"@type":"LocalBusiness","@id":"https://www.equilibria.cloud/#business","name":"Equilibria","url":"https://www.equilibria.cloud/","telephone":"+59171531354","address":{"@type":"PostalAddress","streetAddress":"Av. Arce 2519, Las Torres Mall, Torre B, piso 4, oficina 405","addressLocality":"La Paz","addressCountry":"BO"},"openingHoursSpecification":{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday"],"opens":"09:00","closes":"19:00"},"sameAs":["https://www.instagram.com/equilibria.beauty.b0/","https://www.facebook.com/profile.php?id=61596073720732","https://www.tiktok.com/@equilibria.beauty"]},{"@type":"WebSite","@id":"https://wellness.equilibria.cloud/#website","url":"https://wellness.equilibria.cloud/","name":"Equilibria Wellness","inLanguage":"es-BO","publisher":{"@id":"https://www.equilibria.cloud/#business"}}]};
const structuredData = {...schema, "@graph": [...schema["@graph"], ...experiences.map(item => ({"@type":"Service",name:item.name,serviceType:item.subtitle,description:item.description,provider:{"@id":"https://www.equilibria.cloud/#business"},areaServed:{"@type":"City",name:"La Paz"},url:"https://wellness.equilibria.cloud/#"+item.id}))]};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <a className="seo-skip-link" href="#main-content">Saltar al contenido principal</a>
      <WellnessHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-ambient hero-ambient--left" aria-hidden="true" />
          <div className="hero-ambient hero-ambient--right" aria-hidden="true" />
          <div className="shell hero-layout">
            <div className="hero-copy">
              <div className="eyebrow eyebrow--gold"><span className="eyebrow-rule" /> BIENESTAR HOLÍSTICO · EQUILIBRIA</div>
              <h1 id="hero-title">Un espacio para<br/><em>volver a tu</em><br/><span>centro.</span></h1>
              <p>Una invitación a bajar el ritmo, redescubrir el silencio y conectar con el presente a través del sonido y los sentidos.</p>
              <div className="hero-actions">
                <a className="button button--gold" href="#experiencias">Descubrir experiencias <span aria-hidden="true">↗</span></a>
                <a className="button button--quiet" href="#universo">Explorar nuestro universo <span aria-hidden="true">↓</span></a>
              </div>
              <div className="hero-micro"><span className="small-sun" aria-hidden="true">✺</span> SONIDO <span className="micro-dot"/> PRESENCIA <span className="micro-dot"/> EQUILIBRIO</div>
            </div>
            <div className="hero-visual">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={brand.heroImage} width={1254} height={1254} alt="Cuencos metálicos artesanales, una vela y el emblema de Equilibria Wellness en un ambiente de luz ámbar" fetchPriority="high" />
              <div className="hero-visual__frame" aria-hidden="true" />
            </div>
          </div>
          <div className="hero-bottom shell"><span>UNA EXPERIENCIA PARA LOS SENTIDOS</span><span>01 — 03</span><a href="#filosofia" aria-label="Desplazarse hacia el enfoque de Wellness">DESLIZA PARA EXPLORAR <span aria-hidden="true">↓</span></a></div>
        </section>

        <section className="intro section-light" id="filosofia" aria-labelledby="intro-title">
          <div className="shell intro-grid">
            <div className="intro-aside">
              <div className="section-index"><span className="index-line" /> 01 / NUESTRA ESENCIA</div>
              <figure className="intro-photo"><img src="/images/experiences/cuencos.webp" alt="Cuencos metálicos, una vela y una flor sobre madera" loading="lazy" decoding="async" /><figcaption>El sonido, los materiales y la luz. Imagen referencial del catálogo.</figcaption></figure>
            </div>
            <div className="intro-content">
              <div className="eyebrow">EL ARTE DE LA PAUSA</div>
              <h2 id="intro-title" className="section-title">Hay momentos en los que el bienestar empieza por <em>escuchar.</em></h2>
              <p>En Equilibria Wellness reunimos el sonido, el cuidado corporal, la presencia y el entorno. Una propuesta que celebra los pequeños rituales y el tiempo dedicado a uno mismo.</p>
              <div className="intro-signature"><span aria-hidden="true">✳</span> Respirar · Sentir · Estar</div>
            </div>
          </div>
        </section>

        <div className="wellness-season-divider wellness-season-divider--woodland" aria-hidden="true" />

        <ExperienceSection />

        <section className="pillars section-light" id="universo" aria-labelledby="pillars-title">
          <div className="shell">
            <div className="section-heading-row">
              <div>
                <div className="eyebrow">03 / NUESTRO UNIVERSO</div>
                <h2 id="pillars-title" className="section-title">Tres formas de <em>habitar el presente.</em></h2>
              </div>
              <p>No se trata de hacer más. Se trata de crear espacio para lo esencial.</p>
            </div>
            <div className="pillar-grid">
              {pillars.map((pillar) => (
                <article className="pillar-card" key={pillar.number}>
                  <div className="pillar-card__top"><span>{pillar.number} / 03</span><RayIcon type={pillar.key} /></div>
                  <div className="pillar-card__bottom">
                    <span className="pillar-card__label">{pillar.label}</span>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                    <div className="pillar-card__line" aria-hidden="true" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SensoryGallery />

        <div className="wellness-season-divider wellness-season-divider--lanterns" aria-hidden="true" />

        <section className="interlude interlude--photo" aria-labelledby="interlude-title">
          <div className="interlude-orbit interlude-orbit--one" aria-hidden="true" />
          <div className="interlude-orbit interlude-orbit--two" aria-hidden="true" />
          <div className="interlude-orbit interlude-orbit--three" aria-hidden="true" />
          <div className="shell interlude-content">
            <span className="eyebrow eyebrow--gold">LA BELLEZA DEL SILENCIO</span>
            <div className="interlude-mark" aria-hidden="true">✺</div>
            <h2 id="interlude-title">El silencio también<br/>tiene una <em>frecuencia.</em></h2>
            <p>Una experiencia sensorial no necesita prisa. Solo un instante de atención.</p>
          </div>
        </section>

        <section className="values section-light" aria-labelledby="values-title">
          <div className="shell values-layout">
            <div className="values-intro">
              <div className="eyebrow">04 / EL ENFOQUE</div>
              <h2 className="section-title" id="values-title">Pequeños rituales.<br/><em>Una intención.</em></h2>
              <p>Una filosofía de bienestar que pone en primer plano la experiencia personal, sin promesas extraordinarias ni fórmulas universales.</p>
              <span className="values-decoration" aria-hidden="true">✦</span>
            </div>
            <div className="value-list">
              {principles.map((item) => (
                <article className="value-item" key={item.index}>
                  <span>{item.index}</span>
                  <div><h3>{item.title}</h3><p>{item.text}</p></div>
                  <span className="value-item__glyph" aria-hidden="true">✳</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <InstitutionSection />

        <section className="questions section-light" id="preguntas" aria-labelledby="questions-title">
          <div className="shell questions-layout">
            <div className="questions-intro"><div className="eyebrow">PREGUNTAS FRECUENTES</div><h2 id="questions-title" className="section-title">Conocer antes de <em>explorar.</em></h2><p>Conoce nuestras experiencias, su duración y el enfoque de Equilibria Wellness.</p></div>
            <div className="question-list">
              {faqs.map((faq,i) => (
                <details key={faq.question} className="question-item">
                  <summary><span className="question-number">0{i+1}</span><span>{faq.question}</span><span className="question-plus" aria-hidden="true">+</span></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="closing" aria-labelledby="closing-title">
          <div className="shell closing-content">
            <div className="eyebrow eyebrow--gold">ENCUENTRA TU MOMENTO</div>
            <h2 id="closing-title">Una pausa puede<br/><em>ser el comienzo.</em></h2>
            <p>Explora nuestras experiencias y consulta con el equipo de Equilibria para conocer la disponibilidad.</p>
            <a className="button button--gold" href={wellnessWhatsappUrl} target="_blank" rel="noopener noreferrer">Consultar por WhatsApp <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>

      <footer className="footer" id="contacto" aria-label="Información de Equilibria Wellness">
        <div className="shell footer-layout">
          <div className="footer-brand-col">
            <a className="brand brand--footer" href="#inicio" aria-label="Equilibria Wellness, volver al inicio"><img className="brand-logo" src="/brand/equilibria-wellness.svg" width={260} height={77} alt="" aria-hidden="true"/></a>
            <p>Un espacio para la calma, la escucha y el bienestar consciente.</p>
            <span className="footer-signature">SONIDO · PRESENCIA · EQUILIBRIO</span>
            <nav className="wellness-socials" aria-label="Redes sociales de Equilibria">
              <h2>Síguenos en Equilibria</h2>
              <div className="wellness-social-links">
                {institutionalSocials.map(social => <a key={social.id} href={social.href} target="_blank" rel="noopener noreferrer">{social.label}<span aria-hidden="true">↗</span></a>)}
              </div>
            </nav>
          </div>
          <nav className="footer-col" aria-labelledby="footer-explore">
            <h2 id="footer-explore">Explorar</h2>
            <a href="#experiencias">Experiencias <span aria-hidden="true">→</span></a>
            <a href="#filosofia">Nuestra esencia <span aria-hidden="true">→</span></a>
            <a href="#universo">Nuestro universo <span aria-hidden="true">→</span></a>
            <a href="#preguntas">Preguntas frecuentes <span aria-hidden="true">→</span></a>
            <a href={brand.institutionUrl} target="_blank" rel="noopener noreferrer">Equilibria institucional <span aria-hidden="true">↗</span></a>
          </nav>
          <section className="footer-col wellness-location" aria-labelledby="footer-location-title">
            <h2 id="footer-location-title">Dónde estamos</h2>
            <address className="wellness-address">
              <strong>Las Torres Mall · La Paz</strong>
              <span>{wellnessContact.location}</span>
              <span>{wellnessContact.address}</span>
            </address>
            <a className="wellness-map-action" href={wellnessContact.mapUrl} target="_blank" rel="noopener noreferrer">Ver ubicación <span aria-hidden="true">↗</span></a>
          </section>
          <section className="footer-col wellness-hours" aria-labelledby="footer-hours-title">
            <h2 id="footer-hours-title">Horarios</h2>
            <p>{wellnessContact.weekdays}</p>
            <p>{wellnessContact.saturday}</p>
          </section>
        </div>
        <div className="shell">
          <div className="wellness-contact-strip">
            <div><span className="footer-signature">ATENCIÓN PERSONALIZADA</span><p>Encuentra tu momento de bienestar. Estamos para ayudarte a coordinar tu experiencia.</p><span className="wellness-phone">{wellnessContact.phoneDisplay}</span></div>
            <div className="wellness-contact-actions">
              <a className="button button--gold" href={wellnessWhatsappUrl} target="_blank" rel="noopener noreferrer">Consultar por WhatsApp <span aria-hidden="true">↗</span></a>
              <a className="button button--quiet" href={wellnessContact.telUrl}>Llamar <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
        <div className="shell footer-bottom"><span>© {new Date().getFullYear()} Equilibria Wellness · Parte de Equilibria.</span><span>La disponibilidad se confirma por WhatsApp.</span><a href="#inicio" className="footer-back-top">Volver al inicio <span aria-hidden="true">↑</span></a></div>
      </footer>
    </>
  );
}

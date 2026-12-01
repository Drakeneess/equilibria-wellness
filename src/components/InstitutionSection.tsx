import { brand } from "@/data/site";

export function InstitutionSection() {
  return (
    <section className="institution-section section-light" id="equilibria" aria-labelledby="institution-title">
      <div className="shell institution-panel">
        <div className="institution-copy">
          <span className="eyebrow">Una familia, distintas formas de cuidarte</span>
          <h2 id="institution-title" className="section-title">Conoce <em>Equilibria.</em></h2>
          <p className="institution-lead">Wellness forma parte de una visión más amplia del cuidado y el bienestar.</p>
          <p className="institution-description">Descubre el centro Equilibria, sus servicios de fisioterapia, kinesiología y bienestar, su equipo profesional y su tecnología.</p>
          <a className="button button--gold institution-cta" href={brand.institutionUrl} target="_blank" rel="noopener noreferrer" aria-label="Visitar Equilibria en una nueva pestaña">Visitar Equilibria <span aria-hidden="true">↗</span></a>
          <span className="institution-domain">www.equilibria.cloud</span>
        </div>
        <a className="institution-visual" href={brand.institutionUrl} target="_blank" rel="noopener noreferrer" aria-label="Conocer el centro Equilibria en una nueva pestaña">
          <span className="institution-visual-top"><span>CENTRO EQUILIBRIA</span><span aria-hidden="true">↗</span></span>
          <span className="institution-visual-center">
            <span className="institution-rings" aria-hidden="true"><i/><i/><i/><b/></span>
            <strong>Equilibria</strong>
            <span>Bienestar a tu alcance</span>
          </span>
          <span className="institution-visual-bottom"><span>FISIOTERAPIA · KINESIOLOGÍA · BIENESTAR</span><span>Conocer el centro <span aria-hidden="true">↗</span></span></span>
        </a>
      </div>
    </section>
  );
}

import { ReferencePhoto } from "./ReferencePhoto";

const photos = [
  { id: 6766584, title: "Sonido", caption: "Cuencos y resonancias", alt: "Cuenco tibetano e incienso sobre madera", fallback: "/images/experiences/cuencos.webp", source: "KATRIN BOLOVTSOVA" },
  { id: 6724313, title: "Aromas", caption: "Aceites y detalles aromáticos", alt: "Vela aromática, aceites y lavanda", fallback: "/images/experiences/cuencos.webp", source: "Pexels" },
  { id: 6560348, title: "Rituales", caption: "Texturas y luz cálida", alt: "Vela y elementos de aromaterapia", fallback: "/images/experiences/tierra-y-fuego.webp", source: "Pexels" },
  { id: 6013463, title: "Presencia", caption: "Un instante de quietud", alt: "Cuencos sonoros y velas", fallback: "/images/experiences/viaje-sonoro-premium.webp", source: "Anastasia Shuraeva" },
] as const;

export function SensoryGallery() {
  return (
    <section className="sensory-gallery section-light" aria-labelledby="sensory-title">
      <div className="shell">
        <div className="section-heading-row">
          <div><div className="eyebrow">MATERIA · LUZ · SONIDO</div><h2 className="section-title" id="sensory-title">Una atmósfera que <em>invita a estar.</em></h2></div>
          <p>Elementos que acompañan el universo sensorial de Wellness.</p>
        </div>
        <div className="sensory-gallery-grid">
          {photos.map(photo => (
            <figure className="sensory-figure" key={photo.id}>
              <ReferencePhoto src={`https://images.pexels.com/photos/${photo.id}/pexels-photo-${photo.id}.jpeg?auto=compress&cs=tinysrgb&w=900`} fallback={photo.fallback} alt={photo.alt} />
              <figcaption><strong>{photo.title}</strong><span>{photo.caption}</span></figcaption>
            </figure>
          ))}
        </div>
        <p className="sensory-gallery-note">Imágenes referenciales de la atmósfera y los instrumentos, no fotografías de las instalaciones.</p>
      </div>
    </section>
  );
}

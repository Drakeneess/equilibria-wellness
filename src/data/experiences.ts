// Fuente: catálogo oficial Equilibria Wellness LP, páginas 2–6.
// Las tarifas se excluyen deliberadamente de los datos públicos.
export type Experience = {
  id: string;
  name: string;
  category: "signature" | "therapeutic";
  subtitle: string;
  description: string;
  duration: number;
  motif: "lotus" | "stone" | "sound" | "rest" | "body";
  includes: readonly string[];
};

export const experiences = [
  {
    id: "ritual-equilibria",
    name: "Ritual Equilibria",
    category: "signature",
    subtitle: "Relajación y armonización",
    description: "Un momento de pausa para disfrutar del sonido, la respiración y la relajación guiada.",
    duration: 60,
    motif: "lotus",
    includes: ["Aromaterapia", "Terapia sonora con cuencos tibetanos y de cuarzo", "Alineación de chacras (práctica de bienestar)", "Técnicas de respiración consciente", "Relajación guiada"],
  },
  {
    id: "tierra-y-fuego",
    name: "Ritual Tierra y Fuego",
    category: "signature",
    subtitle: "Masaje terapéutico con piedras calientes",
    description: "Una experiencia corporal que combina el calor de las piedras con técnicas manuales y de fisioterapia, orientada al confort y la relajación.",
    duration: 75,
    motif: "stone",
    includes: ["Masaje corporal integral", "Piedras calientes volcánicas", "Técnicas miofasciales", "Terapia manual e instrumental", "Toksen"],
  },
  {
    id: "viaje-sonoro-premium",
    name: "Viaje Sonoro Premium",
    category: "signature",
    subtitle: "Gong y cuencos tibetanos y de cuarzo",
    description: "Una inmersión sonora que invita a la quietud, la introspección y la escucha.",
    duration: 75,
    motif: "sound",
    includes: ["Gong", "Cuencos tibetanos", "Cuencos de cuarzo", "Integración final guiada"],
  },
  {
    id: "stress-free",
    name: "Stress Free",
    category: "signature",
    subtitle: "Descanso y relajación integral",
    description: "Un espacio de descanso para quienes buscan hacer una pausa después de jornadas exigentes.",
    duration: 90,
    motif: "rest",
    includes: ["Aromaterapia", "Terapia sonora", "Terapia manual cervical y craneal", "Piedras calientes", "Respiración consciente", "Relajación profunda"],
  },
  {
    id: "reset-corporal-profundo",
    name: "Reset Corporal Profundo",
    category: "therapeutic",
    subtitle: "Bienestar corporal y valoración fisioterapéutica",
    description: "Una experiencia orientada a personas con fatiga muscular o tensiones corporales, que comienza con una valoración fisioterapéutica.",
    duration: 90,
    motif: "body",
    includes: ["Valoración fisioterapéutica", "Liberación miofascial manual e instrumental", "Ventosas", "Gua Sha corporal"],
  },
] as const satisfies readonly Experience[];

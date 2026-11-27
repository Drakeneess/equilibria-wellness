"use client";

import { useState } from "react";

type ReferencePhotoProps = {
  src: string;
  fallback: string;
  alt: string;
  className?: string;
};

export function ReferencePhoto({ src, fallback, alt, className }: ReferencePhotoProps) {
  const [failed, setFailed] = useState(false);
  return <img className={className} src={failed ? fallback : src} alt={alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />;
}

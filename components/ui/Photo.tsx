import Image, { type StaticImageData } from "next/image";

import cadenasClavier from "@/public/images/cadenas-clavier.jpg";
import codeEcran from "@/public/images/code-ecran.jpg";

/*
 * Photos Unsplash (licence Unsplash : usage libre, attribution non obligatoire) :
 *  - clavier : « Cadenas et clés posés sur un clavier d'ordinateur » — unsplash.com/photos/cX8kNl8X0Ys
 *  - code : « Un gros plan d'un écran d'ordinateur avec du code » — unsplash.com/photos/genkxag3nY4
 */
const photos = {
  clavier: { src: cadenasClavier, alt: "Cadenas et clés posés sur un clavier d'ordinateur" },
  code: { src: codeEcran, alt: "Lignes de code sur un écran d'ordinateur" },
} satisfies Record<string, { src: StaticImageData; alt: string }>;

export type PhotoName = keyof typeof photos;

/**
 * Photo plein cadre (remplit son parent, qui doit être positionné).
 * Recolorée en cyan par globals.css. Zoom lent et continu (« Ken Burns ») + léger zoom au survol d'un parent .zoom-media.
 */
export default function Photo({
  name,
  decorative = false,
  position = "50% 50%",
  sizes = "100vw",
  preload = false,
  className = "",
}: {
  name: PhotoName;
  decorative?: boolean;
  position?: string;
  sizes?: string;
  preload?: boolean;
  className?: string;
}) {
  const p = photos[name];
  return (
    <div className={`photo absolute inset-0 overflow-hidden ${className}`}>
      <Image
        src={p.src}
        alt={decorative ? "" : p.alt}
        fill
        sizes={sizes}
        preload={preload}
        placeholder="blur"
        className="object-cover animate-[kenburns_28s_ease-in-out_infinite_alternate]"
        style={{ objectPosition: position }}
      />
    </div>
  );
}

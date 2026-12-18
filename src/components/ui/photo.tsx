import Image from "next/image";
import { IMG, type ImgKey } from "@/lib/images";

/**
 * A cover-fitted photo from the image registry. The parent must be positioned and sized
 * (relative + a height or aspect ratio); the photo fills it.
 */
export function Photo({
  name,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  className = "",
  eager = false,
  decorative = false,
}: {
  name: ImgKey;
  sizes?: string;
  className?: string;
  /** load right away instead of when scrolled near (for images that appear mid-animation) */
  eager?: boolean;
  /** true when nearby text already says what the image shows */
  decorative?: boolean;
}) {
  const img = IMG[name];
  return <Image src={img.src} alt={decorative ? "" : img.alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} className={`object-cover ${className}`} />;
}

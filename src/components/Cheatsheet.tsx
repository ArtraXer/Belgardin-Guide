import Image from "next/image";
import { Download, ImageOff } from "lucide-react";
export default function Cheatsheet({ image, alt, language }: { image: string | null; alt: string; language: "es" | "en" }) {
  if (!image) return <div className="cheatsheet-empty"><ImageOff size={25} /><h3>{language === "es" ? "Cheatsheet todavía no disponible" : "Cheat sheet not available yet"}</h3><p>{language === "es" ? "Cuando tengas la imagen final, coloca el archivo en public/images y añade su ruta en src/content/gates.ts." : "When the final image is ready, put it in public/images and add its path in src/content/gates.ts."}</p></div>;
  return <div className="cheatsheet-wrap"><a href={image} target="_blank" rel="noreferrer" className="cheatsheet-preview" aria-label={language === "es" ? "Abrir cheatsheet a tamaño completo" : "Open full-size cheat sheet"}><Image src={image} alt={alt} width={1600} height={2200} sizes="(max-width: 760px) 100vw, 900px" /></a><a className="download-link" href={image} download><Download size={16} />{language === "es" ? "Descargar cheatsheet" : "Download cheat sheet"}</a></div>;
}

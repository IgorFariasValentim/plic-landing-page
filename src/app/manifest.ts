import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Plic — Academia Diária para o Cérebro",
    short_name: "Plic",
    description:
      "Treinos diários de 5 minutos baseados em neurociência prática para memória, foco e raciocínio.",
    start_url: "/app",
    display: "standalone",
    background_color: "#faf8f4",
    theme_color: "#6e2cf4",
    lang: "pt-BR",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}

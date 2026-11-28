import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Plic — Dê um estalo no seu foco e na sua memória",
  description: "Transforme o que você estuda em memória de longo prazo com Repetição Espaçada (SM-2), Active Recall, blocos de foco profundo e treinos gamificados em 5 minutos por dia.",
  icons: {
    icon: [
      { url: "https://framerusercontent.com/sites/icons/default-favicon-light.v1.png", media: "(prefers-color-scheme: light)" },
      { url: "https://framerusercontent.com/sites/icons/default-favicon-dark.v1.png", media: "(prefers-color-scheme: dark)" }
    ],
    apple: "https://framerusercontent.com/sites/icons/default-touch-icon.v3.png"
  },
  openGraph: {
    type: "website",
    title: "Plic — Dê um estalo no seu foco",
    description: "Academia diária para o cérebro em 5 minutos. Neurociência real, treinos gamificados de memória, foco e raciocínio. Comece grátis.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Plic — Dê um estalo no seu foco",
    description: "Academia diária para o cérebro em 5 minutos. Neurociência real, treinos gamificados de memória, foco e raciocínio. Comece grátis.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" dir="ltr" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const observer = new MutationObserver((mutations) => {
                    for (let i = 0; i < mutations.length; i++) {
                      const mutation = mutations[i];
                      if (mutation.target && mutation.target.removeAttribute) {
                        mutation.target.removeAttribute('bis_skin_checked');
                      }
                    }
                  });
                  observer.observe(document.documentElement, {
                    attributes: true,
                    attributeFilter: ['bis_skin_checked'],
                    subtree: true
                  });
                } catch (e) {}
              })();
            `
          }}
        />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

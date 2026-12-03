import type { NextConfig } from "next";
import guidePdf from "./src/content/guide-pdf.json";
import { siteConfig } from "./src/lib/site-config";
import { VECCHI_SLUG_GUIDE_PDF } from "./src/lib/vecchi-slug";

const nextConfig: NextConfig = {
  // Le guide PDF (public/guide-pdf/<slug>.pdf, in italiano) ripetono il testo della pagina del viaggio:
  // l'header Link rel="canonical" dice a Google che l'originale è la pagina HTML, così il PDF non le
  // ruba la posizione né conta come contenuto duplicato. Resta scaricabile e linkato come prima.
  async headers() {
    return Object.keys(guidePdf).map((slug) => ({
      source: `/guide-pdf/${slug}.pdf`,
      headers: [{ key: "Link", value: `<${siteConfig.url}/it/viaggi/${slug}>; rel="canonical"` }],
    }));
  },
  // Guide PDF rinominate (public/guide-pdf/ è fuori dal proxy): 308 dal vecchio nome al nuovo.
  async redirects() {
    return Object.entries(VECCHI_SLUG_GUIDE_PDF).map(([vecchio, nuovo]) => ({
      source: `/guide-pdf/${vecchio}.pdf`,
      destination: `/guide-pdf/${nuovo}.pdf`,
      permanent: true,
    }));
  },
  images: {
    // 50 solo per le filigrane (decorative, quasi trasparenti); 75 è il valore di sempre
    qualities: [50, 75],
  },
  experimental: {
    // 404 vera, renderizzata sul server, per gli indirizzi che non corrispondono a nessuna rotta:
    // il layout radice sta in app/[lang], quindi serve src/app/global-not-found.tsx
    globalNotFound: true,
    // solo sviluppo locale: disco del Mac quasi pieno, la cache di Turbopack in .next/dev arriva a ~500 MB
    turbopackFileSystemCacheForDev: false,
  },
};

export default nextConfig;

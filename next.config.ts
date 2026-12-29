import type { NextConfig } from "next";
import guidePdf from "./src/content/guide-pdf.json";
import guidePdfEn from "./src/content/guide-pdf-en.json";
import guidePdfEs from "./src/content/guide-pdf-es.json";
import slugEn from "./src/content/i18n/en/slug.json";
import slugEs from "./src/content/i18n/es/slug.json";
import { siteConfig } from "./src/lib/site-config";
import { VECCHI_SLUG_GUIDE_PDF } from "./src/lib/vecchi-slug";

const nextConfig: NextConfig = {
  // Le guide PDF ripetono il testo della pagina del viaggio: l'header Link rel="canonical" dice a Google
  // che l'originale è la pagina HTML, così il PDF non le ruba la posizione né conta come contenuto
  // duplicato. Resta scaricabile e linkato come prima. Ogni PDF punta alla pagina nella sua lingua:
  // public/guide-pdf/<slug>.pdf (italiano) → /it/viaggi/<slug>; le traduzioni in public/guide-pdf/en|es/
  // (registri guide-pdf-en|es.json, src/lib/guide-pdf.ts) → /trips/<slug inglese>, /es/viajes/<slug spagnolo>.
  async headers() {
    const canonico = (source: string, pagina: string) => ({
      source,
      headers: [{ key: "Link", value: `<${siteConfig.url}${pagina}>; rel="canonical"` }],
    });
    const viaggiEn: Record<string, string> = slugEn.viaggi;
    const viaggiEs: Record<string, string> = slugEs.viaggi;
    // Header di sicurezza su tutte le risposte (HSTS lo aggiunge già Vercel). Niente CSP per ora:
    // X-Frame-Options copre il clickjacking; una CSP andrebbe provata prima in Report-Only.
    const sicurezza = {
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
      ],
    };
    return [
      sicurezza,
      ...Object.keys(guidePdf).map((slug) => canonico(`/guide-pdf/${slug}.pdf`, `/it/viaggi/${slug}`)),
      ...Object.keys(guidePdfEn).map((slug) => canonico(`/guide-pdf/en/${slug}.pdf`, `/trips/${viaggiEn[slug] ?? slug}`)),
      ...Object.keys(guidePdfEs).map((slug) => canonico(`/guide-pdf/es/${slug}.pdf`, `/es/viajes/${viaggiEs[slug] ?? slug}`)),
    ];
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

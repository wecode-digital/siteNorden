import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** Idiomas do site (manter igual a src/i18n/config.ts). */
const LOCALE = ":locale(pt|en|es)";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fixa a raiz do projeto (há um lockfile solto no home do usuário que o Next
  // detectaria como raiz por engano).
  turbopack: {
    root: __dirname,
  },
  experimental: {
    // O root layout fica em app/[locale]; a 404 de URLs sem rota vem de
    // app/global-not-found.tsx.
    globalNotFound: true,
  },
  images: {
    // Imagens/posters cadastrados no VTEX (media gallery do CMS) vêm de *.vtexassets.com.
    remotePatterns: [
      { protocol: "https", hostname: "**.vtexassets.com" },
    ],
  },
  /**
   * Redirects permanentes (308) de URLs que já existiram ou foram linkadas e
   * hoje dão 404. Rodam antes do middleware.
   */
  async redirects() {
    return [
      // Botão "Explorar todas as soluções" da home apontava para /nossos-servicos (404).
      { source: `/${LOCALE}/nossos-servicos`, destination: "/:locale/servicos", permanent: true },
      { source: `/${LOCALE}/nossos-servi%C3%A7os`, destination: "/:locale/servicos", permanent: true },
      { source: "/nossos-servicos", destination: "/pt/servicos", permanent: true },
      // Canonical antigo da política de privacidade apontava para /privacy-policy (404).
      { source: `/${LOCALE}/privacy-policy`, destination: "/:locale/politica-privacidade", permanent: true },
      { source: "/privacy-policy", destination: "/pt/politica-privacidade", permanent: true },
    ];
  },
  /**
   * O domínio *.vercel.app (usado no webhook do CMS) serve o mesmo site que
   * norden.ec. `noindex` evita conteúdo duplicado no Google; não afeta o webhook.
   */
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<host>.*)\.vercel\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;

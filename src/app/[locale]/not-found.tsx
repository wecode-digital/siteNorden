"use client";

import Link from "next/link";
import { useLocale } from "@/i18n/LocaleProvider";
import { localizedHref } from "@/i18n/routing";
import type { LocalizedText } from "@/i18n/text";
import { rethinkSans } from "@/lib/fonts";

const COPY: Record<"title" | "text" | "home" | "cases" | "contact", LocalizedText> = {
  title: { pt: "Página não encontrada", en: "Page not found", es: "Página no encontrada" },
  text: {
    pt: "O endereço que você acessou não existe ou mudou de lugar.",
    en: "The page you are looking for doesn't exist or has moved.",
    es: "La página que buscas no existe o cambió de lugar.",
  },
  home: { pt: "Ir para a home", en: "Go to home", es: "Ir al inicio" },
  cases: { pt: "Ver cases", en: "See cases", es: "Ver casos" },
  contact: { pt: "Fale com a gente", en: "Contact us", es: "Contáctanos" },
};

/**
 * 404 dentro do site (header/footer, no idioma da URL). Renderizada quando uma
 * página chama `notFound()` — ex.: /pt/pagina-que-nao-existe.
 */
export default function NotFound() {
  const { locale, t } = useLocale();

  return (
    <main
      style={{
        paddingTop: "calc(var(--norden-header-height) + 64px)",
        paddingBottom: 96,
        paddingInline: 16,
        textAlign: "center",
      }}
    >
      <title>{`${t(COPY.title)} | Norden`}</title>
      <h1 className={rethinkSans.className} style={{ fontSize: "clamp(32px, 6vw, 56px)", marginBottom: 16 }}>
        {t(COPY.title)}
      </h1>
      <p style={{ marginBottom: 32 }}>{t(COPY.text)}</p>
      <nav style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
        <Link href={localizedHref("/", locale)}>{t(COPY.home)}</Link>
        <Link href={localizedHref("/cases", locale)}>{t(COPY.cases)}</Link>
        <Link href={localizedHref("/entre-em-contato", locale)}>{t(COPY.contact)}</Link>
      </nav>
    </main>
  );
}

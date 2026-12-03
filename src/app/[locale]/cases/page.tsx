import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getAllCases } from "@/lib/cms";
import { buildMetadata } from "@/lib/seo";
import CasesShowcase from "@/sections/Cases/CasesShowcase";

/**
 * Listagem de todos os cases (/cases). Página fixa — mais específica que a rota
 * dinâmica [...slug], então tem prioridade. Lista todos os cases publicados
 * (content-type `case`), sem botão "ver mais". ISR on-demand.
 */
export const revalidate = false;

const TITLE = { pt: "Nossos Cases", en: "Our Cases", es: "Nuestros Casos" };

const DESCRIPTION = {
  pt: "Cases de sucesso de e-commerce da Norden: resultados reais de estratégia, implantação e growth.",
  en: "Norden's e-commerce success stories: real results in strategy, implementation and growth.",
  es: "Casos de éxito de e-commerce de Norden: resultados reales en estrategia, implementación y growth.",
};

type Params = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title: TITLE[locale],
    description: DESCRIPTION[locale],
    locale,
    path: "/cases",
  });
}

export default async function CasesPage() {
  const cases = await getAllCases();

  return (
    <main style={{ paddingTop: "var(--norden-header-height)" }}>
      <CasesShowcase title={TITLE} cases={cases} showMore={false} featured={false} titleAs="h1" />
    </main>
  );
}

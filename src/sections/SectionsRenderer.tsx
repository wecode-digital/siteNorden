import type { CmsSection } from "@/lib/cms";
import { sectionRegistry } from "./registry";
import type { TitleLevel } from "./titleLevel";

/** Sections que já renderizam o próprio H1 (a página não precisa de outro). */
const OWN_H1_SECTIONS = new Set(["CareersHero"]);

/**
 * Sections que aceitam `titleAs` e o campo do CMS que vira o título. A primeira
 * delas (na ordem da página) com título preenchido recebe "h1".
 */
const TITLE_FIELD: Record<string, string> = {
  Ecosystem: "title",
  Methodology: "listTitle",
  Solutions: "title",
  Atuacao: "title",
  Certifications: "title",
  Trajectory: "title",
  Leadership: "title",
  Growth: "title",
  AboutMethodology: "title",
  JobsList: "title",
  CasesShowcase: "title",
  ContactForm: "form",
  ClientsList: "config",
};

/** Índice da section que recebe o H1, ou -1 se a página já tiver um H1 próprio. */
function h1SectionIndex(sections: CmsSection[]): number {
  if (sections.some((s) => OWN_H1_SECTIONS.has(s.name))) return -1;
  return sections.findIndex((s) => {
    const field = TITLE_FIELD[s.name];
    if (!field) return false;
    if (s.name === "ContactForm") return true; // o form sempre tem título (há fallback)
    return Boolean(s.data?.[field]);
  });
}

/**
 * Percorre as sections de um documento do CMS e renderiza cada uma com o
 * componente correspondente no registry. Sections sem componente registrado
 * são ignoradas (com aviso em dev).
 *
 * `withH1` (padrão true): a primeira section com título vira H1. Passe false
 * quando a página já tiver H1 fora das sections.
 */
export function SectionsRenderer({ sections, withH1 = true }: { sections: CmsSection[]; withH1?: boolean }) {
  const h1Index = withH1 ? h1SectionIndex(sections) : -1;

  return (
    <>
      {sections.map((section, index) => {
        const Component = sectionRegistry[section.name];

        if (!Component) {
          if (process.env.NODE_ENV !== "production") {
            // eslint-disable-next-line no-console
            console.warn(`[CMS] Section sem componente registrado: "${section.name}"`);
          }
          return null;
        }

        const titleAs: TitleLevel | undefined = TITLE_FIELD[section.name]
          ? index === h1Index
            ? "h1"
            : "h2"
          : undefined;

        return (
          <Component
            key={section.id ?? `${section.name}-${index}`}
            {...section.data}
            {...(titleAs ? { titleAs } : {})}
          />
        );
      })}
    </>
  );
}

/**
 * Nível do título principal de uma section. O `SectionsRenderer` passa "h1"
 * para a primeira section da página que tem título, as demais ficam em "h2".
 * Assim toda página montada pelo CMS tem exatamente um H1 (SEO/acessibilidade).
 */
export type TitleLevel = "h1" | "h2";

export interface TitleLevelProps {
  titleAs?: TitleLevel;
}

import type { MetadataRoute } from "next";
import { LOCALES } from "@/i18n/config";
import { getAllBasePaths } from "@/lib/cms";
import { languageAlternates, localizedUrl } from "@/lib/seo";

/**
 * Sitemap com as 3 versões de cada página e os alternates hreflang
 * (`xhtml:link`), para o Google ligar pt/en/es entre si.
 *
 * Sem `lastModified`: o CMS não expõe a data de atualização de cada documento,
 * e uma data falsa (sempre "agora") faz o Google ignorar o campo.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = await getAllBasePaths();

  return paths.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: localizedUrl(path, locale),
      alternates: { languages: languageAlternates(path) },
    }))
  );
}

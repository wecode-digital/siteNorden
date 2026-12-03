import type { Metadata } from "next";
import { DEFAULT_LOCALE, HREFLANG, LOCALES, type Locale } from "@/i18n/config";
import { localizedHref } from "@/i18n/routing";
import { t, type LocalizedText } from "@/i18n/text";

/**
 * Configuração central de SEO. Dados da empresa (razão social, endereço,
 * telefone, redes sociais) ficam hardcoded aqui — ainda não cadastrados no
 * CMS. Preencher os campos marcados com TODO assim que os dados existirem;
 * campos vazios são omitidos automaticamente do JSON-LD (ver `organizationJsonLd`).
 */
export const SITE_URL = "https://norden.ec";
export const SITE_NAME = "Norden";

export const ORGANIZATION = {
  name: "Norden",
  legalName: "Norden",
  // Marcas que se uniram/foram consolidadas na Norden — ajuda o Google a
  // associar buscas pelo nome antigo à entidade atual (Knowledge Graph).
  alternateName: ["Centric", "Brava", "Wecode"] as string[],
  url: SITE_URL,
  // Raster ≥ 112px: o Google não aceita SVG como logo em dados estruturados.
  logo: `${SITE_URL}/favicon-192.png`,
  email: "ola@norden.ec",
  telephone: "+555422220235",
  address: {
    streetAddress: "Rua Olavo Bilac, 503 - Sala 4 - Rio Branco",
    addressLocality: "Caxias do Sul",
    addressRegion: "RS",
    postalCode: "95010-080",
    addressCountry: "BR",
  } as
    | {
        streetAddress?: string;
        addressLocality?: string;
        addressRegion?: string;
        addressCountry?: string;
        postalCode?: string;
      }
    | undefined,
  sameAs: ["https://www.instagram.com/ec.norden/","https://www.linkedin.com/company/nordenec/posts/?feedView=all" , "https://www.facebook.com/Norden.ec"] as string[],
};

export { HREFLANG };
const OG_LOCALE: Record<Locale, string> = { pt: "pt_BR", en: "en_US", es: "es_ES" };

/** Imagem de compartilhamento padrão (páginas sem imagem própria). */
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-home.png`;

/** URL absoluta de um caminho sem idioma (`/sobre`) no idioma dado (`https://norden.ec/en/sobre`). */
export function localizedUrl(path: string, locale: Locale): string {
  return `${SITE_URL}${localizedHref(path, locale)}`;
}

/** Mapa hreflang → URL das 3 versões de um caminho, mais o `x-default` (pt). */
export function languageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of LOCALES) languages[HREFLANG[locale]] = localizedUrl(path, locale);
  languages["x-default"] = localizedUrl(path, DEFAULT_LOCALE);
  return languages;
}

/**
 * Tradução opcional do SEO, cadastrada no CMS na configuração "SEO (traduções)"
 * (`settings.seoTranslations`, ver cms/faststore/content-types.json).
 */
export type SeoTranslations = Partial<Record<Locale, { title?: string; description?: string }>>;

/** SEO como vem do CMS. `title`/`description` aceitam string ou texto trilíngue. */
export interface CmsSeo {
  title?: LocalizedText | string;
  description?: LocalizedText | string;
  canonical?: string;
  translations?: SeoTranslations;
}

/** Resolve title/description no idioma: tradução cadastrada → campo base. */
export function resolveSeoText(
  seo: CmsSeo | null | undefined,
  locale: Locale
): { title?: string; description?: string } {
  const tr = seo?.translations?.[locale];
  return {
    title: tr?.title?.trim() || t(seo?.title, locale) || undefined,
    description: tr?.description?.trim() || t(seo?.description, locale) || undefined,
  };
}

// O template do layout já acrescenta " | Norden" — remove o sufixo se o CMS
// também cadastrou (evitava "… | Norden | Norden").
const BRAND_SUFFIX = /\s*[|–—-]\s*Norden\s*$/i;

function cleanTitle(title?: string): string | undefined {
  if (!title) return undefined;
  const cleaned = title.replace(BRAND_SUFFIX, "").trim();
  return cleaned || undefined;
}

interface PageMetaInput {
  title?: string;
  description?: string;
  locale: Locale;
  /** Caminho público SEM idioma (ex.: "/", "/sobre", "/cases/luz-da-lua"). */
  path: string;
  image?: string;
}

/**
 * Monta um `Metadata` padronizado: title, description, canonical, hreflang,
 * OpenGraph e Twitter.
 *
 * O canonical é SEMPRE a própria URL no idioma atual (`https://norden.ec/{locale}{path}`).
 * O campo `canonical` do CMS é ignorado de propósito: estava preenchido com
 * `www.norden.ec/...` sem idioma, que redireciona, e o Google descartava a tag.
 */
export function buildMetadata({ title, description, locale, path, image }: PageMetaInput): Metadata {
  const url = localizedUrl(path, locale);
  const pageTitle = cleanTitle(title);
  const ogImage = image || DEFAULT_OG_IMAGE;
  const ogTitle = pageTitle ? `${pageTitle} | ${SITE_NAME}` : SITE_NAME;

  return {
    title: pageTitle,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      title: ogTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [ogImage],
    },
  };
}

/** JSON-LD Organization — inclui só os campos de `ORGANIZATION` já preenchidos. */
export function organizationJsonLd(): Record<string, unknown> {
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    // ProfessionalService é um LocalBusiness: habilita endereço/telefone no
    // painel local do Google. Continua valendo como Organization.
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: ORGANIZATION.name,
    url: ORGANIZATION.url,
  };

  if (ORGANIZATION.legalName) org.legalName = ORGANIZATION.legalName;
  if (ORGANIZATION.alternateName.length > 0) org.alternateName = ORGANIZATION.alternateName;
  if (ORGANIZATION.logo) org.logo = ORGANIZATION.logo;
  if (ORGANIZATION.email) org.email = ORGANIZATION.email;
  if (ORGANIZATION.telephone) org.telephone = ORGANIZATION.telephone;
  if (ORGANIZATION.sameAs.length > 0) org.sameAs = ORGANIZATION.sameAs;
  if (ORGANIZATION.address && Object.values(ORGANIZATION.address).some(Boolean)) {
    org.address = { "@type": "PostalAddress", ...ORGANIZATION.address };
  }

  return org;
}

/** JSON-LD WebSite (nome do site e idiomas), ligado à Organization. */
export function websiteJsonLd(locale: Locale): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: localizedUrl("/", locale),
    inLanguage: HREFLANG[locale],
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

/** JSON-LD BreadcrumbList a partir de pares (nome, caminho sem idioma). */
export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
  locale: Locale
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: localizedUrl(item.path, locale),
    })),
  };
}

/** Serializa JSON-LD para `<script type="application/ld+json">` (escapa `<`). */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

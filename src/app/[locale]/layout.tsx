import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer/Footer";
import {
  GoogleTagManagerNoScript,
  GoogleTagManagerScript,
} from "@/components/GoogleTagManager/GoogleTagManager";
import Header from "@/components/Header/Header";
import { isLocale, LOCALES } from "@/i18n/config";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { getFooterData, getHeaderData } from "@/lib/cms";
import { inter } from "@/lib/fonts";
import { HREFLANG, jsonLdString, organizationJsonLd, SITE_URL, websiteJsonLd } from "@/lib/seo";
import "../globals.scss";

/**
 * Root layout (fica em `[locale]` para o `<html lang>` sair certo já no HTML
 * do servidor — pt-BR / en / es). Não existe `app/layout.tsx`: URLs que não
 * casam com nenhuma rota usam `app/global-not-found.tsx`.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Norden",
    template: "%s | Norden",
  },
  description: "Norden",
  icons: {
    // SVG pros navegadores (mais nítido na aba); PNG à parte porque o Google
    // não lê favicon em SVG no resultado de busca — precisa de um raster.
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/favicon-192.png", sizes: "192x192" }],
  },
  // Google Search Console — gera <meta name="google-site-verification" ...>.
  verification: {
    google: "9fPa8uXv9pfAlQXt-Md2iUfZV5e71Tetk8TIV1gBcG8",
  },
};

/** Pré-renderiza as 3 variantes de idioma — combinado automaticamente pelo
 * Next com o `generateStaticParams` de cada rota filha (locale × slug). */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const [header, footer] = await Promise.all([getHeaderData(), getFooterData()]);

  return (
    <html lang={HREFLANG[locale]}>
      <head>
        <GoogleTagManagerScript />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: jsonLdString([organizationJsonLd(), websiteJsonLd(locale)]) }}
        />
        {/* Desliga a restauração automática de scroll do navegador (reload/voltar
            "lembra" a posição por padrão) e força o topo em todo carregamento. */}
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; } window.scrollTo(0, 0);`,
          }}
        />
      </head>
      {/* Inter aplicada diretamente no body; os filhos herdam. */}
      <body className={inter.className}>
        <GoogleTagManagerNoScript />
        <LocaleProvider initialLocale={locale}>
          <Header data={header} />
          {children}
          <Footer data={footer} />
        </LocaleProvider>
      </body>
    </html>
  );
}

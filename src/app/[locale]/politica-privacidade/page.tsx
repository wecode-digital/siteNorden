import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { getPrivacyPolicy } from "@/lib/cms";
import { buildMetadata, resolveSeoText } from "@/lib/seo";
import PrivacyPolicy from "@/sections/PrivacyPolicy/PrivacyPolicy";

/**
 * Página de Política de Privacidade (content-type `privacyPolicy`, singleton).
 * ISR on-demand (webhook do CMS).
 */
export const revalidate = false;

type Params = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const found = await getPrivacyPolicy();
  if (!found) return {};
  const { title, description } = resolveSeoText(found.seo, locale);
  // Caminho real da rota (antes apontava para /privacy-policy, que dá 404).
  return buildMetadata({ title, description, locale, path: "/politica-privacidade" });
}

export default async function PrivacyPolicyPage() {
  const found = await getPrivacyPolicy();
  if (!found) notFound();

  return (
    <main style={{ paddingTop: "var(--norden-header-height)" }}>
      <PrivacyPolicy content={found.content} />
    </main>
  );
}

/**
 * Eventos para o GTM (`window.dataLayer`). O GTM repassa ao GA4; lá cada
 * evento precisa ser marcado como "evento-chave" para contar como conversão.
 *
 * Eventos disparados pelo site:
 * - `generate_lead` (evento recomendado do GA4): envio do formulário de contato.
 *   Parâmetros: `form_name`, `page_path`, `locale`.
 * - `job_application`: envio de candidatura em /carreiras.
 *   Parâmetros: `job_title`, `page_path`, `locale`.
 *
 * Nunca enviar dados pessoais (nome, e-mail, telefone) nos parâmetros.
 */
type DataLayerEvent = { event: string } & Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function pushDataLayerEvent(payload: DataLayerEvent): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    page_path: window.location.pathname,
    locale: document.documentElement.lang,
    ...payload,
  });
}

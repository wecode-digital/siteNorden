/**
 * Roda uma vez no navegador, antes do app ficar interativo.
 *
 * Desliga a restauração automática de scroll do navegador (reload/voltar
 * "lembra" a posição por padrão) e força o topo em todo carregamento.
 *
 * Fica aqui, e não num <script> no layout: o root layout está em app/[locale]
 * e é re-renderizado no cliente (troca de idioma, 404), o que gerava o erro
 * "Encountered a script tag while rendering React component".
 */
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

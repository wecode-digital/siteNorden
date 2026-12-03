import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isLocale, LOCALE_COOKIE, LOCALES } from "@/i18n/config";

/**
 * Todo path precisa de um prefixo de idioma (`/pt`, `/en`, `/es`) — sem
 * exceção, nem para o padrão. Quem chega sem prefixo é redirecionado pro
 * idioma decidido por `?lang=` > cookie salvo > padrão (pt).
 *
 * Redirect permanente (308): o Google consolida os sinais (links, histórico)
 * na URL com idioma. Com 307 ele mantinha `/` e `/clientes` como canônicas.
 * O idioma escolhido por cookie/`?lang=` só vale para visitantes; o Googlebot
 * não manda cookie e sempre vai para /pt.
 */
export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  const firstSegment = pathname.split("/")[1];
  if ((LOCALES as readonly string[]).includes(firstSegment)) {
    return NextResponse.next();
  }

  // Idioma em maiúsculas (/PT/sobre) → minúsculas (/pt/sobre), em vez de virar /pt/PT/sobre (404).
  const lowered = firstSegment.toLowerCase();
  if (isLocale(lowered)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${lowered}${pathname.slice(firstSegment.length + 1)}`;
    return NextResponse.redirect(url, 308);
  }

  const fromQuery = searchParams.get("lang");
  const fromCookie = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = isLocale(fromQuery) ? fromQuery : isLocale(fromCookie) ? fromCookie : DEFAULT_LOCALE;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  url.searchParams.delete("lang");

  return NextResponse.redirect(url, 308);
}

export const config = {
  // Exclui /api/*, /_next/* e qualquer caminho com extensão de arquivo
  // (robots.txt, sitemap.xml, favicon.svg, imagens, etc.) — nada disso deve
  // ganhar prefixo de idioma nem ser redirecionado.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};

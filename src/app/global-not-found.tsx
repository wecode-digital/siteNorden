import type { Metadata } from "next";
import { inter } from "@/lib/fonts";
import "./globals.scss";

/**
 * 404 para URLs que não casam com nenhuma rota (o root layout fica em
 * `[locale]`, então não há layout global para compor a 404). Na prática quase
 * tudo sem prefixo de idioma é redirecionado pelo middleware; aqui caem só
 * caminhos com extensão de arquivo inexistentes.
 */
export const metadata: Metadata = {
  title: "Página não encontrada | Norden",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <main style={{ padding: "96px 16px", textAlign: "center" }}>
          <h1 style={{ fontSize: 40, marginBottom: 16 }}>Página não encontrada</h1>
          <p style={{ marginBottom: 32 }}>O endereço que você acessou não existe ou mudou de lugar.</p>
          <a href="/pt">Ir para a home da Norden</a>
        </main>
      </body>
    </html>
  );
}

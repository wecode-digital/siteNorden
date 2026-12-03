"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import AnimatedText from "@/components/AnimatedText/AnimatedText";
import { HREFLANG, LOCALES, LOCALE_LABELS } from "@/i18n/config";
import { saveLocalePreference, useLocale } from "@/i18n/LocaleProvider";
import { swapLocaleInPath } from "@/i18n/routing";
import styles from "./Header.module.scss";
import { GlobeIcon } from "./icons";

interface LanguageSelectorProps {
  /** Direção das opções no dropdown. Header = vertical; menu mobile = horizontal. */
  orientation?: "vertical" | "horizontal";
  /** Classe extra no container (define tamanho/cor via CSS vars --lang-*). */
  className?: string;
}

/**
 * Seletor de idioma. Exibe o idioma ativo; ao clicar, abre a lista PT/EN/ES
 * (com animação de abre/fecha). A opção ativa é destacada com underline.
 * Mesma lógica em qualquer lugar; só a orientação/estilo mudam via props.
 *
 * As opções são links reais (`<a href="/en/...">`), não botões: assim o Google
 * descobre e rastreia as versões em outros idiomas a partir de qualquer página.
 */
export function LanguageSelector({
  orientation = "vertical",
  className,
}: LanguageSelectorProps) {
  const { locale } = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Fecha ao clicar fora.
  useEffect(() => {
    if (!open) return;
    const onDocClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  return (
    <div className={`${styles.lang} ${className ?? ""}`} ref={ref}>
      <button
        type="button"
        className={styles.langButton}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Selecionar idioma"
      >
        <GlobeIcon className={styles.langIcon} />
        <AnimatedText value={LOCALE_LABELS[locale]} />
      </button>

      {/* Sempre montado: .langMenuOpen controla a animação de abre/fecha. */}
      <ul
        className={[
          styles.langMenu,
          orientation === "horizontal" ? styles.langMenuHorizontal : "",
          open ? styles.langMenuOpen : "",
        ].join(" ")}
      >
        {LOCALES.map((option) => (
          <li key={option}>
            <Link
              href={swapLocaleInPath(pathname, option)}
              hrefLang={HREFLANG[option]}
              lang={HREFLANG[option]}
              aria-current={option === locale ? "true" : undefined}
              className={`${styles.langOption} ${option === locale ? styles.langOptionActive : ""}`}
              onClick={() => {
                saveLocalePreference(option);
                setOpen(false);
              }}
            >
              {LOCALE_LABELS[option]}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

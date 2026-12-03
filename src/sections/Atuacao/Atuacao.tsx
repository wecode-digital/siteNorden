"use client";

import AnimatedText from "@/components/AnimatedText/AnimatedText";
import { useLocale } from "@/i18n/LocaleProvider";
import { rethinkSans } from "@/lib/fonts";
import styles from "./Atuacao.module.scss";
import type { AtuacaoProps } from "./types";
import type { TitleLevelProps } from "@/sections/titleLevel";

export function Atuacao({ titleAs = "h2", title, description, image, imageDesktop }: AtuacaoProps & TitleLevelProps) {
  const { t } = useLocale();

  const mobileSrc = t(image) || t(imageDesktop);
  const desktopSrc = t(imageDesktop) || t(image);
  const sameImage = mobileSrc === desktopSrc;

  if (!title && !description && !mobileSrc && !desktopSrc) return null;

  return (
    <section className={styles.atuacao}>
      {(title || description) && (
        <div className={styles.text}>
          {title && (
            <AnimatedText as={titleAs} className={`${styles.title} ${rethinkSans.className}`} value={title} />
          )}
          {description && (
            <p className={styles.description}>
              <AnimatedText value={description} />
            </p>
          )}
        </div>
      )}

      {(mobileSrc || desktopSrc) && (
        <div className={styles.imageWrap}>
          {sameImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={styles.image} src={mobileSrc} alt="" />
          ) : (
            <>
              {mobileSrc && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className={`${styles.image} ${styles.mobileOnly}`} src={mobileSrc} alt="" />
              )}
              {desktopSrc && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className={`${styles.image} ${styles.desktopOnly}`} src={desktopSrc} alt="" />
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}

export default Atuacao;

"use client";

import AnimatedText from "@/components/AnimatedText/AnimatedText";
import { rethinkSans } from "@/lib/fonts";
import styles from "./Certifications.module.scss";
import type { CertificationsProps } from "./types";
import type { TitleLevelProps } from "@/sections/titleLevel";

export function Certifications({ titleAs = "h2", title, description, cards = [] }: CertificationsProps & TitleLevelProps) {
  if (!title && cards.length === 0) return null;

  return (
    <section className={styles.certifications}>
      {(title || description) && (
        <div className={styles.head}>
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

      {cards.length > 0 && (
        <div className={styles.grid}>
          {cards.map((card, i) => (
            <div key={i} className={styles.card}>
              {card.icon && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className={styles.cardIcon} src={card.icon} alt="" />
              )}
              <div className={styles.cardText}>
                {card.title && <p className={styles.cardTitle}><AnimatedText value={card.title} /></p>}
                {card.description && (
                  <p className={styles.cardDescription}><AnimatedText value={card.description} /></p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Certifications;

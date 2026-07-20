import { useTranslations } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero({ locale }: { locale: string }) {
  const t = useTranslations("hero");
  const getLocalePath = (path: string) => `/${locale}${path}`;

  return (
    <section className={styles.hero}>
      <div className={styles.imageWrapper}>
        <Image
          src="/hero.jpg"
          alt="Restaurant Galata"
          fill
          preload
          sizes="100vw"
          className={styles.image}
        />
        <div className={styles.overlay}></div>
        <div className={styles.grain}></div>
      </div>

      <div className={styles.frame} aria-hidden="true"></div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>
          <span className={styles.eyebrowLine}></span>
          {t("eyebrow")}
          <span className={styles.eyebrowLine}></span>
        </p>

        <h1 className={styles.title}>
          <span className={styles.titleAccent}>{t("tagline")}</span>
          <span className={styles.titleMain}>{t("tagline2")}</span>
        </h1>

        <div className={styles.ornament} aria-hidden="true">
          <span className={styles.ornamentLine}></span>
          <span className={styles.ornamentDiamond}></span>
          <span className={styles.ornamentLine}></span>
        </div>

        <p className={styles.subtitle}>{t("subtitle")}</p>

        <div className={styles.actions}>
          <Link href={getLocalePath("/reservations")} className={styles.ctaPrimary}>
            <span>{t("cta_primary")}</span>
          </Link>
          <Link href={getLocalePath("/menu")} className={styles.ctaSecondary}>
            {t("cta_secondary")}
            <span className={styles.ctaArrow} aria-hidden="true">
              &rarr;
            </span>
          </Link>
        </div>
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        <span className={styles.scrollLabel}>{t("scroll")}</span>
        <span className={styles.scrollLine}></span>
      </div>
    </section>
  );
}

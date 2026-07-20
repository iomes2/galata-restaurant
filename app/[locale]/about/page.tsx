import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import PostcardHero from "@/components/PostcardHero/PostcardHero";
import styles from "./about.module.css";

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations();

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <PostcardHero
          eyebrow={t("about.eyebrow")}
          titleLine1={t("about.title_line1")}
          titleAccent={t("about.title_accent")}
          tagline={t("about.subtitle")}
          image="/interior.jpg"
          imageAlt="Salão do Galata"
          stampTop="İstanbul · Luxembourg"
          stampBottom="est. 2023 · halal"
          origin={{ label: "İstanbul", coords: "41°01′ N · 28°58′ E" }}
          destination={{ label: "Luxembourg", coords: "49°36′ N · 6°08′ E" }}
        />

        {/* Story — editorial column with drop cap */}
        <section className={styles.storySection}>
          <div className="container">
            <div className={styles.storyGrid}>
              <div className={styles.storyMarker}>
                <span className={styles.markerLabel}>{t("about.story_label")}</span>
                <svg viewBox="0 0 24 60" className={styles.markerLine} aria-hidden>
                  <path
                    d="M 12,2 L 12,58 M 8,58 L 16,58"
                    stroke="var(--color-gold)"
                    strokeWidth="1"
                    fill="none"
                  />
                  <circle cx="12" cy="2" r="2.5" fill="var(--color-gold)" />
                </svg>
              </div>
              <article className={styles.storyBody}>
                <p className={styles.storyLead}>
                  <span className={styles.dropCap}>{t("about.story1").charAt(0)}</span>
                  {t("about.story1").slice(1)}
                </p>
                <p>{t("about.story2")}</p>
                <p>{t("about.story3")}</p>
              </article>
            </div>
          </div>
        </section>

        {/* Values — asymmetric row with ornaments */}
        <section className={styles.valuesSection}>
          <div className="container">
            <div className={styles.valuesHeader}>
              <span className={styles.sectionLabel}>{t("about.values_label")}</span>
              <h2 className={styles.valuesTitle}>{t("about.values_title")}</h2>
            </div>
            <div className={styles.valuesGrid}>
              {(["authenticity", "quality", "hospitality"] as const).map((key, i) => (
                <div className={styles.valueCard} key={key}>
                  <span className={styles.valueIndex}>0{i + 1}</span>
                  <div className={styles.valueOrnament}>
                    <svg viewBox="0 0 40 40" aria-hidden>
                      <g fill="none" stroke="var(--color-gold)" strokeWidth="1">
                        <circle cx="20" cy="20" r="14" />
                        <circle cx="20" cy="20" r="8" />
                        <path d="M 20,2 L 20,10 M 20,30 L 20,38 M 2,20 L 10,20 M 30,20 L 38,20" />
                        <circle cx="20" cy="20" r="2" fill="var(--color-gold)" />
                      </g>
                    </svg>
                  </div>
                  <h3 className={styles.valueTitle}>{t(`about.values.${key}.title`)}</h3>
                  <p className={styles.valueDesc}>{t(`about.values.${key}.desc`)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Chef — editorial split with real photo */}
        <section className={styles.chefSection}>
          <div className="container">
            <div className={styles.chefGrid}>
              <div className={styles.chefImageWrap}>
                <div className={styles.chefImageInner}>
                  <Image
                    src="/chef-berat.jpg"
                    alt={t("about.chef_name")}
                    fill
                    sizes="(max-width: 900px) 100vw, 40vw"
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                  />
                </div>
                <span className={styles.chefCaption}>{t("about.chef_caption")}</span>
              </div>
              <div className={styles.chefText}>
                <span className={styles.sectionLabel}>{t("about.team_label")}</span>
                <h2 className={styles.chefName}>{t("about.chef_name")}</h2>
                <p className={styles.chefRole}>{t("about.chef_role")}</p>
                <blockquote className={styles.chefQuote}>
                  <span className={styles.quoteMark}>&ldquo;</span>
                  {t("about.chef_bio")}
                </blockquote>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}

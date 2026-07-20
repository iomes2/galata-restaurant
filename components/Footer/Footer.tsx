import { useTranslations } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer({ locale }: { locale: string }) {
  const t = useTranslations();
  
  const getLocalePath = (path: string) => `/${locale}${path}`;
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={`container ${styles.container}`}>
          <div className={styles.brand}>
            <Link href={getLocalePath("/")} className={styles.logo}>
              <div className={styles.logoImageWrapper}>
                <Image 
                  src="/logo_galata.jpg" 
                  alt="Galata Restaurant Logo" 
                  fill 
                  sizes="45px"
                  style={{ objectFit: "contain", borderRadius: "50%" }} 
                />
              </div>
              <span className={styles.logoText}>Galata</span>
            </Link>
            <p className={styles.tagline}>{t("footer.tagline")}</p>
            <div className={styles.socials}>
              <a href="#" aria-label="Instagram" className={styles.socialLink}>Ig</a>
              <a href="#" aria-label="Facebook" className={styles.socialLink}>Fb</a>
              <a href="#" aria-label="TripAdvisor" className={styles.socialLink}>Ta</a>
            </div>
          </div>

          <div className={styles.linksBlock}>
            <h4 className={styles.title}>{t("footer.links_title")}</h4>
            <ul className={styles.links}>
              <li><Link href={getLocalePath("/menu")}>{t("nav.menu")}</Link></li>
              <li><Link href={getLocalePath("/reservations")}>{t("nav.reservations")}</Link></li>
              <li><Link href={getLocalePath("/about")}>{t("nav.about")}</Link></li>
              <li><Link href={getLocalePath("/contact")}>{t("nav.contact")}</Link></li>
            </ul>
          </div>

          <div className={styles.links}>
            <h4 className={styles.title}>{t("nav.contact")}</h4>
            <address className={styles.address}>
              <p><strong>Galata Place Guillaume</strong></p>
              <p>Place Guillaume II 32</p>
              <p>Luxembourg</p>
              <br/>
              <p><strong>Galata Rue Chimay</strong></p>
              <p>11 Rue Chimay</p>
              <p>Luxembourg</p>
              <br/>
              <p>
                <a href="tel:+352691881400" className={styles.contactLink}>+352 691 881 400</a>
              </p>
              {t("contact.email") && (
                <p>
                  <a href={`mailto:${t("contact.email")}`} className={styles.contactLink}>{t("contact.email")}</a>
                </p>
              )}
            </address>
          </div>

          <div className={styles.links}>
            <h4 className={styles.title}>Delivery</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a href="#" className={styles.contactLink} target="_blank" rel="noopener noreferrer">Order on Wolt</a>
              <a href="#" className={styles.contactLink} target="_blank" rel="noopener noreferrer">Order on Uber Eats</a>
              <a href="#" className={styles.contactLink} target="_blank" rel="noopener noreferrer">Order on WeDely</a>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomContainer}`}>
          <p>© {currentYear} Galata Restaurant. {t("footer.rights")}</p>
          <p className={styles.madeIn}>{t("footer.made_in")}</p>
        </div>
      </div>
    </footer>
  );
}

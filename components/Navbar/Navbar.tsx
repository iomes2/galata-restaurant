"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const t = useTranslations("nav");
  const tContact = useTranslations("contact");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  const switchLocale = (newLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
    setMenuOpen(false);
  };

  const getLocalePath = (path: string) => `/${locale}${path}`;

  const navLinks = [
    { href: "/", label: t("home") },
    { href: "/menu", label: t("menu") },
    { href: "/about", label: t("about") },
    { href: "/contact", label: t("contact") },
  ];

  const locales = [
    { code: "fr", label: "FR" },
    { code: "en", label: "EN" },
    { code: "pt", label: "PT" },
    { code: "tr", label: "TR" },
  ];

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`} role="navigation" aria-label="Main navigation">
      <div className={styles.container}>
        {/* Left Side: CARDAPIO (Menu) */}
        <div className={styles.leftNav}>
          <Link href={getLocalePath("/menu")} className={styles.leftLink}>
            {t("menu")}
          </Link>
        </div>

        {/* Center: Logo */}
        <Link href={getLocalePath("/")} className={styles.logo} id="nav-logo">
          <div className={styles.logoImageWrapper}>
            <Image 
              src="/logo_galata.jpg" 
              alt="Galata Restaurant Logo" 
              fill 
              sizes="42px"
              style={{ objectFit: "contain", borderRadius: "50%" }} 
            />
          </div>
          <span className={styles.logoText}>Galata</span>
        </Link>

        {/* Right Side: Hamburger */}
        <div className={styles.rightNav}>
          <button
            className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            id="nav-hamburger"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Sidebar Menu */}
      <div className={`${styles.sidebar} ${menuOpen ? styles.sidebarOpen : ""}`} role="dialog" aria-modal="true">
        <ul className={styles.sidebarLinks} role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={getLocalePath(link.href)}
                className={styles.sidebarLink}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
          {/* Language Switcher inside Sidebar */}
          {locales.map((loc) => (
            <li key={loc.code}>
              <button
                onClick={() => switchLocale(loc.code)}
                className={styles.sidebarLink}
                style={{ opacity: locale === loc.code ? 1 : 0.6 }}
              >
                {loc.label}
              </button>
            </li>
          ))}
        </ul>

        {tContact("email") && (
          <>
            <div className={styles.sidebarDivider}></div>
            <div className={styles.sidebarContact}>
              <a href={`mailto:${tContact("email")}`}>{tContact("email")}</a>
            </div>
          </>
        )}

        <div className={styles.sidebarFooter}>
          <Link
            href={getLocalePath("/reservations")}
            className={styles.sidebarReserve}
            onClick={() => setMenuOpen(false)}
          >
            {t("reserve_cta")}
          </Link>
        </div>
      </div>
    </nav>
  );
}

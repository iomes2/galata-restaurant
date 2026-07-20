import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero/Hero";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations();

  return (
    <>
      <Navbar />
      <main>
        <Hero locale={locale} />
        
        {/* Featured Section */}
        <section className="section">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <div className="ornament" style={{ margin: "0 auto 1.5rem", maxWidth: "200px" }}>
                <span className="ornament-line"></span>
                <span className="ornament-diamond"></span>
                <span className="ornament-line"></span>
              </div>
              <h2 className="gold-text" style={{ marginBottom: "1rem" }}>{t("featured.title")}</h2>
              <p>{t("featured.subtitle")}</p>
            </div>
            
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
              {(t.raw("menu.highlights.items") as { name: string; description: string; image: string }[]).map((item) => (
                <div className="glass-card" style={{ padding: "0", overflow: "hidden" }} key={item.name}>
                  <div style={{ position: "relative", height: "250px" }}>
                    <Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: "cover" }} />
                  </div>
                  <div style={{ padding: "2rem" }}>
                    <h3 style={{ marginBottom: "0.5rem" }}>{item.name}</h3>
                    <p style={{ fontSize: "0.9rem", color: "var(--color-cream-muted)" }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ textAlign: "center", marginTop: "4rem" }}>
              <Link href={`/${locale}/menu`} className="btn-outline">
                {t("hero.cta_secondary")}
              </Link>
            </div>
          </div>
        </section>
        
        {/* About Preview Section */}
        <section className="section" style={{ background: "rgba(255, 255, 255, 0.02)" }}>
          <div className="container">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
              <div>
                <span className="section-label">{t("about_preview.label")}</span>
                <h2 style={{ marginBottom: "2rem" }}>{t("about_preview.title")}</h2>
                <p style={{ marginBottom: "2rem", fontSize: "1.1rem" }}>{t("about_preview.description")}</p>
                <Link href={`/${locale}/about`} className="btn-primary">
                  <span>{t("about_preview.cta")}</span>
                </Link>
              </div>
              <div style={{ position: "relative", height: "600px", borderRadius: "4px", overflow: "hidden" }}>
                <Image src="/interior.jpg" alt="Restaurant interior" fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: "cover" }} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}

import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import MenuCard from "@/components/MenuCard/MenuCard";
import { MenuSection, DrinksSection } from "@/components/MenuList/MenuList";

export default async function Menu({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations();

  const highlights = t.raw("menu.highlights.items");
  const categories = t.raw("menu.categories");

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "220px" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "5rem" }}>
            <h1 style={{ marginBottom: "1rem" }}>{t("menu.title")}</h1>
            <p style={{ maxWidth: "600px", margin: "0 auto" }}>{t("menu.subtitle")}</p>
            <div className="divider" style={{ margin: "2rem auto" }}></div>
          </div>

          {/* Highlights */}
          <div style={{ marginBottom: "7rem" }}>
            <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
              <div className="ornament" style={{ margin: "0 auto 1.5rem", maxWidth: "200px" }}>
                <span className="ornament-line"></span>
                <span className="ornament-diamond"></span>
                <span className="ornament-line"></span>
              </div>
              <h2 className="gold-text" style={{ marginBottom: "1rem" }}>
                {t("menu.highlights.title")}
              </h2>
              <p style={{ maxWidth: "600px", margin: "0 auto" }}>{t("menu.highlights.subtitle")}</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "2rem" }}>
              {highlights.map((item: { name: string; description: string; price: string; image: string }) => (
                <MenuCard
                  key={item.name}
                  name={item.name}
                  description={item.description}
                  price={item.price}
                  image={item.image}
                />
              ))}
            </div>
          </div>

          {/* Full menu */}
          <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
            <MenuSection
              title={categories.pizza.title}
              note={categories.pizza.note}
              items={categories.pizza.items}
              columns={false}
            />
            <MenuSection title={categories.pide.title} items={categories.pide.items} columns={false} />
            <MenuSection
              title={categories.wraps.title}
              subtitle={categories.wraps.subtitle}
              items={categories.wraps.items}
            />
            <MenuSection
              title={categories.burgers.title}
              subtitle={categories.burgers.subtitle}
              items={categories.burgers.items}
            />
            <MenuSection title={categories.sides.title} items={categories.sides.items} />
            <MenuSection
              title={categories.plates.title}
              subtitle={categories.plates.subtitle}
              items={categories.plates.items}
            />
            <MenuSection title={categories.salads.title} items={categories.salads.items} />
            <MenuSection title={categories.soup.title} items={categories.soup.items} columns={false} />
            <MenuSection title={categories.kids.title} items={categories.kids.items} columns={false} />
            <MenuSection title={categories.desserts.title} items={categories.desserts.items} />
            <MenuSection title={categories.coffee.title} items={categories.coffee.items} />
            <DrinksSection title={categories.drinks.title} groups={categories.drinks.groups} />
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}

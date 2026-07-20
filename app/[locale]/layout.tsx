import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/src/i18n/routing";
import SmoothScroll from "@/components/SmoothScroll/SmoothScroll";
import "../globals.css";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  const titles: Record<string, string> = {
    fr: "Galata Restaurant – Cuisine Turque & Méditerranéenne à Luxembourg",
    en: "Galata Restaurant – Turkish & Mediterranean Cuisine in Luxembourg",
    pt: "Galata Restaurant – Culinária Turca & Méditerrânea no Luxemburgo",
    tr: "Galata Restaurant – Lüksemburg'da Türk ve Akdeniz Mutfağı",
  };

  const descriptions: Record<string, string> = {
    fr: "Découvrez une expérience culinaire turque et méditerranéenne exceptionnelle au cœur de Luxembourg-Ville. Réservez votre table dès maintenant.",
    en: "Experience exceptional Turkish and Mediterranean cuisine in the heart of Luxembourg City. Book your table now.",
    pt: "Experiencie uma culinária turca e mediterrânea excepcional no coração da cidade do Luxemburgo. Reserve sua mesa agora.",
    tr: "Lüksemburg şehrinin kalbinde olağanüstü Türk ve Akdeniz mutfağını deneyimleyin. Masanızı hemen ayırtın.",
  };

  return {
    title: titles[locale] || titles.fr,
    description: descriptions[locale] || descriptions.fr,
    keywords: ["restaurant", "turc", "luxembourg", "méditerranéen", "galata", "gastronomie"],
    openGraph: {
      title: titles[locale] || titles.fr,
      description: descriptions[locale] || descriptions.fr,
      type: "website",
      locale: locale,
      siteName: "Galata Restaurant",
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "fr" | "en" | "pt" | "tr")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

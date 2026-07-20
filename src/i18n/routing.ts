import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en", "pt", "tr"],
  defaultLocale: "fr",
});

import type { Locale } from "./locales";
import type { Dict } from "./types";

export async function getDict(locale: Locale): Promise<Dict> {
  const dictionaries = {
    en: () => import("./dictionaries/en").then((module) => module.dict),
    ru: () => import("./dictionaries/ru").then((module) => module.dict),
  };

  return dictionaries[locale]();
}
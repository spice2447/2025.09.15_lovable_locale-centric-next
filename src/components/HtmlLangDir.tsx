import { useEffect } from "react";
import type { Locale } from "@/i18n/locales";

interface HtmlLangDirProps {
  locale: Locale;
}

export const HtmlLangDir = ({ locale }: HtmlLangDirProps) => {
  useEffect(() => {
    const htmlElement = document.documentElement;
    htmlElement.lang = locale;
    htmlElement.dir = "ltr"; // можно расширить для RTL языков
  }, [locale]);

  return null;
};
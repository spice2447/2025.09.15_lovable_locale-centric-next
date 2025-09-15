import type { Locale } from "@/i18n/locales";

interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  canonical?: string;
}

export function generateSEOTitle(pageTitle: string, siteName: string = "Your Site"): string {
  return `${pageTitle} | ${siteName}`;
}

export function generateCanonicalUrl(pathname: string, locale: Locale, baseUrl: string = "https://yoursite.com"): string {
  return `${baseUrl}/${locale}${pathname === "/" ? "" : pathname}`;
}

export function generateAlternateUrls(pathname: string, locales: readonly Locale[], baseUrl: string = "https://yoursite.com") {
  return locales.map(locale => ({
    hrefLang: locale,
    href: generateCanonicalUrl(pathname, locale, baseUrl)
  }));
}

export function generateStructuredData(type: "Organization" | "WebSite" | "WebPage", data: Record<string, any>) {
  const baseData = {
    "@context": "https://schema.org",
    "@type": type,
    ...data
  };

  return JSON.stringify(baseData, null, 2);
}
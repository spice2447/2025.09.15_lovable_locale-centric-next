import { useEffect, useState } from "react";
import { Outlet, useParams, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { isValidLocale, defaultLocale, type Locale } from "@/i18n/locales";
import { getDict } from "@/i18n/getDict";
import type { Dict } from "@/i18n/types";
import { HtmlLangDir } from "@/components/HtmlLangDir";
import { Header } from "@/components/sections/Navbar/VariantA/Header";
import { Footer } from "@/components/sections/Footer/Footer";

const queryClient = new QueryClient();

const AppLayout = () => {
  const { locale: localeParam } = useParams<{ locale: string }>();
  const [dict, setDict] = useState<Dict | null>(null);

  // Validate locale
  if (!localeParam || !isValidLocale(localeParam)) {
    return <Navigate to={`/${defaultLocale}`} replace />;
  }

  const locale: Locale = localeParam;

  useEffect(() => {
    getDict(locale).then(setDict);
  }, [locale]);

  if (!dict) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <>
      <HtmlLangDir locale={locale} />
      <div className="min-h-screen flex flex-col">
        <Header dict={dict} locale={locale} />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer dict={dict} />
      </div>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AppLayout />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

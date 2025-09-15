import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { locales, type Locale } from "@/i18n/locales";

interface LanguageSelectorProps {
  locale: Locale;
}

export const LanguageSelector = ({ locale }: LanguageSelectorProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLocaleChange = (newLocale: Locale) => {
    const pathWithoutLocale = location.pathname.substring(3); // Remove /:locale
    navigate(`/${newLocale}${pathWithoutLocale}`);
  };

  const languageLabels: Record<Locale, string> = {
    en: "EN",
    ru: "RU",
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="font-medium">
          {languageLabels[locale]}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {locales.map((loc) => (
          <DropdownMenuItem
            key={loc}
            onClick={() => handleLocaleChange(loc)}
            className={locale === loc ? "bg-accent" : ""}
          >
            {languageLabels[loc]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
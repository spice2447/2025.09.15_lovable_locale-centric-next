import { useState } from "react";
import { Logo } from "./Logo";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";
import { LanguageSelector } from "./LanguageSelector";
import { MobileToggle } from "./MobileToggle";
import type { Dict } from "@/i18n/types";
import type { Locale } from "@/i18n/locales";

interface HeaderProps {
  dict: Dict;
  locale: Locale;
}

export const Header = ({ dict, locale }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Logo />
          
          <DesktopNav dict={dict} />
          
          <div className="flex items-center gap-4">
            <LanguageSelector locale={locale} />
            <MobileToggle 
              isOpen={isMobileMenuOpen} 
              onToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            />
          </div>
        </div>
      </div>
      
      <MobileMenu 
        dict={dict} 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />
    </header>
  );
};
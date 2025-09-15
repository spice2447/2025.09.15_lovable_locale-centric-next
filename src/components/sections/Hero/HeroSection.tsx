import { Button } from "@/components/ui/button";
import type { Dict } from "@/i18n/types";

interface HeroSectionProps {
  dict: Dict;
}

export const HeroSection = ({ dict }: HeroSectionProps) => {
  return (
    <section className="relative py-20 lg:py-32 bg-gradient-hero" id="home">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6">
            {dict.home.hero.title}
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {dict.home.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              {dict.home.hero.ctaPrimary}
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8">
              {dict.home.hero.ctaSecondary}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
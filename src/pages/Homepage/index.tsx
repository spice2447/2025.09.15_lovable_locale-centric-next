import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getDict } from "@/i18n/getDict";
import { isValidLocale, defaultLocale, type Locale } from "@/i18n/locales";
import type { Dict } from "@/i18n/types";
import { HeroSection } from "@/components/sections/Hero/HeroSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Homepage = () => {
  const { locale: localeParam } = useParams<{ locale: string }>();
  const locale: Locale = isValidLocale(localeParam) ? localeParam : defaultLocale;
  const [dict, setDict] = useState<Dict | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDict(locale).then((dictionary) => {
      setDict(dictionary);
      setLoading(false);
    });
  }, [locale]);

  if (loading || !dict) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection dict={dict} />

      {/* About Section */}
      <section className="py-20" id="about">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">{dict.home.about.title}</h2>
            <p className="text-lg text-muted-foreground">{dict.home.about.text}</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{dict.home.features.title}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {dict.home.features.items.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20" id="reviews">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{dict.home.testimonials.title}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {dict.home.testimonials.items.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <blockquote className="text-lg mb-4">"{testimonial.quote}"</blockquote>
                  <div className="text-sm">
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{dict.home.pricing.title}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {dict.home.pricing.plans.map((plan, index) => (
              <Card key={index} className={plan.popular ? "border-primary ring-2 ring-primary/20" : ""}>
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{plan.plan}</CardTitle>
                  <div className="text-3xl font-bold text-primary">{plan.price}</div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <span className="text-primary mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full" 
                    variant={plan.popular ? "default" : "outline"}
                  >
                    {dict.home.hero.ctaPrimary}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{dict.home.faq.title}</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-6">
            {dict.home.faq.items.map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.q}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">{dict.home.cta.title}</h2>
          <Button 
            size="lg" 
            variant="secondary"
            className="text-lg px-8"
          >
            {dict.home.cta.button}
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Homepage;
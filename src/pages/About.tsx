import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getDict } from "@/i18n/getDict";
import { isValidLocale, defaultLocale, type Locale } from "@/i18n/locales";
import type { Dict } from "@/i18n/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const About = () => {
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
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold mb-6">{dict.about.title}</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {dict.about.text}
            </p>
          </div>

          {/* Sections */}
          <div className="grid gap-8">
            {dict.about.sections.map((section, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-2xl">{section.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {section.text}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
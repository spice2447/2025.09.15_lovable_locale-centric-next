import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getDict } from "@/i18n/getDict";
import { isValidLocale, defaultLocale, type Locale } from "@/i18n/locales";
import type { Dict } from "@/i18n/types";
import { Card, CardContent } from "@/components/ui/card";

const Reviews = () => {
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
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold mb-6">{dict.reviews.title}</h1>
          </div>

          {/* Reviews Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dict.reviews.items.map((review, index) => (
              <Card key={index} className="h-full">
                <CardContent className="pt-6 h-full flex flex-col">
                  <blockquote className="text-lg mb-6 flex-grow">
                    "{review.text}"
                  </blockquote>
                  <div className="text-sm border-t pt-4">
                    <div className="font-semibold text-foreground">
                      {review.author}
                    </div>
                    {review.role && (
                      <div className="text-muted-foreground">
                        {review.role}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
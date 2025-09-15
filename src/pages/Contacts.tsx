import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { getDict } from "@/i18n/getDict";
import { isValidLocale, defaultLocale, type Locale } from "@/i18n/locales";
import type { Dict } from "@/i18n/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

const Contacts = () => {
  const { locale: localeParam } = useParams<{ locale: string }>();
  const locale: Locale = isValidLocale(localeParam) ? localeParam : defaultLocale;
  const [dict, setDict] = useState<Dict | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>();

  useEffect(() => {
    getDict(locale).then((dictionary) => {
      setDict(dictionary);
      setLoading(false);
    });
  }, [locale]);

  const onSubmit = async (data: ContactForm) => {
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    if (!dict) return;
    
    toast({
      title: dict.contacts.form.success,
      variant: "default",
    });
    
    reset();
  };

  const onError = () => {
    if (!dict) return;
    
    toast({
      title: dict.contacts.form.error,
      variant: "destructive",
    });
  };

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
            <h1 className="text-4xl font-bold mb-6">{dict.contacts.title}</h1>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{dict.contacts.form.submit}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit, onError)} className="space-y-6">
                  <div>
                    <Label htmlFor="name">{dict.contacts.form.name}</Label>
                    <Input
                      id="name"
                      {...register("name", { 
                        required: dict.contacts.form.error,
                        minLength: { value: 2, message: dict.contacts.form.error }
                      })}
                      className={errors.name ? "border-destructive" : ""}
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email">{dict.contacts.form.email}</Label>
                    <Input
                      id="email"
                      type="email"
                      {...register("email", { 
                        required: dict.contacts.form.error,
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: dict.contacts.form.error
                        }
                      })}
                      className={errors.email ? "border-destructive" : ""}
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="message">{dict.contacts.form.message}</Label>
                    <Textarea
                      id="message"
                      rows={5}
                      {...register("message", { 
                        required: dict.contacts.form.error,
                        minLength: { value: 10, message: dict.contacts.form.error }
                      })}
                      className={errors.message ? "border-destructive" : ""}
                    />
                    {errors.message && (
                      <p className="text-sm text-destructive mt-1">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "..." : dict.contacts.form.submit}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">{dict.contacts.info.address}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {dict.contacts.info.address}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">{dict.contacts.form.email}</CardTitle>
                </CardHeader>
                <CardContent>
                  <a 
                    href={`mailto:${dict.contacts.info.email}`}
                    className="text-primary hover:underline"
                  >
                    {dict.contacts.info.email}
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
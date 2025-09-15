export type Dict = {
  nav: {
    home: string;
    about: string;
    reviews: string;
    privacy: string;
    contacts: string;
  };
  home: {
    hero: {
      title: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
    };
    about: {
      title: string;
      text: string;
    };
    features: {
      title: string;
      items: {
        title: string;
        text: string;
      }[];
    };
    testimonials: {
      title: string;
      items: {
        name: string;
        quote: string;
        role: string;
      }[];
    };
    pricing: {
      title: string;
      plans: {
        plan: string;
        price: string;
        features: string[];
        popular?: boolean;
      }[];
    };
    faq: {
      title: string;
      items: {
        q: string;
        a: string;
      }[];
    };
    cta: {
      title: string;
      button: string;
    };
  };
  footer: {
    rights: string;
  };
};
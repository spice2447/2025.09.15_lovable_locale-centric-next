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
  about: {
    title: string;
    text: string;
    sections: {
      title: string;
      text: string;
    }[];
  };
  reviews: {
    title: string;
    items: {
      author: string;
      role?: string;
      text: string;
    }[];
  };
  contacts: {
    title: string;
    form: {
      name: string;
      email: string;
      message: string;
      submit: string;
      success: string;
      error: string;
    };
    info: {
      address: string;
      email: string;
    };
  };
  footer: {
    rights: string;
  };
};
import type { Dict } from "../types";

export const dict: Dict = {
  nav: {
    home: "Home",
    about: "About",
    reviews: "Reviews",
    privacy: "Privacy",
    contacts: "Contacts",
  },
  home: {
    hero: {
      title: "Build Amazing Digital Experiences",
      subtitle: "Transform your ideas into stunning web applications with modern tools and best practices",
      ctaPrimary: "Get Started",
      ctaSecondary: "Learn More",
    },
    about: {
      title: "About Our Platform",
      text: "We help businesses create exceptional digital experiences through innovative design and cutting-edge technology. Our team of experts is dedicated to delivering solutions that drive results.",
    },
    features: {
      title: "Why Choose Us",
      items: [
        {
          title: "Modern Technology",
          text: "Built with the latest frameworks and best practices for optimal performance",
        },
        {
          title: "Responsive Design",
          text: "Perfect user experience across all devices and screen sizes",
        },
        {
          title: "Fast Performance",
          text: "Optimized for speed with lightning-fast loading times",
        },
      ],
    },
    testimonials: {
      title: "What Our Clients Say",
      items: [
        {
          name: "Sarah Johnson",
          quote: "Outstanding quality and exceptional service. Highly recommended!",
          role: "CEO, TechStart",
        },
        {
          name: "Michael Chen",
          quote: "The team delivered beyond our expectations. Amazing results!",
          role: "CTO, InnovateCorp",
        },
        {
          name: "Emily Davis",
          quote: "Professional, reliable, and incredibly talented developers.",
          role: "Product Manager, DigitalFlow",
        },
      ],
    },
    pricing: {
      title: "Choose Your Plan",
      plans: [
        {
          plan: "Starter",
          price: "$29/month",
          features: ["5 Projects", "Basic Support", "10GB Storage"],
        },
        {
          plan: "Professional",
          price: "$59/month",
          features: ["Unlimited Projects", "Priority Support", "100GB Storage", "Advanced Analytics"],
          popular: true,
        },
        {
          plan: "Enterprise",
          price: "$99/month",
          features: ["Everything in Pro", "Custom Integrations", "1TB Storage", "24/7 Phone Support"],
        },
      ],
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          q: "How long does a typical project take?",
          a: "Project timelines vary depending on complexity, but most projects are completed within 2-6 weeks.",
        },
        {
          q: "Do you provide ongoing support?",
          a: "Yes, we offer comprehensive support and maintenance packages for all our projects.",
        },
        {
          q: "Can you work with existing systems?",
          a: "Absolutely! We specialize in integrating with existing platforms and databases.",
        },
      ],
    },
    cta: {
      title: "Ready to Get Started?",
      button: "Contact Us Today",
    },
  },
  about: {
    title: "About Us",
    text: "We are a team of passionate professionals dedicated to creating exceptional digital experiences. Our mission is to help businesses thrive in the digital age through innovative solutions and cutting-edge technology.",
    sections: [
      {
        title: "Our Mission",
        text: "To empower businesses with innovative digital solutions that drive growth and success in an ever-evolving technological landscape.",
      },
      {
        title: "Our Values",
        text: "We believe in transparency, quality, and customer-centric approach. Every project is an opportunity to build lasting relationships and deliver exceptional value.",
      },
      {
        title: "Our Expertise",
        text: "With years of experience in web development, design, and digital strategy, we bring deep technical knowledge and creative thinking to every project.",
      },
    ],
  },
  reviews: {
    title: "Client Reviews",
    items: [
      {
        author: "Sarah Johnson",
        role: "CEO, TechStart",
        text: "Working with this team was an absolute pleasure. They delivered a stunning website that exceeded all our expectations. Professional, responsive, and incredibly talented.",
      },
      {
        author: "Michael Chen",
        role: "Marketing Director, InnovateCorp",
        text: "The attention to detail and quality of work is outstanding. Our new website has significantly improved our conversion rates and user engagement.",
      },
      {
        author: "Emily Davis",
        role: "Founder, DigitalFlow",
        text: "From concept to launch, the entire process was smooth and professional. The team understood our vision and brought it to life perfectly.",
      },
      {
        author: "David Wilson",
        text: "Exceptional service and support. The website looks amazing and performs flawlessly across all devices. Highly recommend!",
      },
      {
        author: "Lisa Brown",
        role: "Product Manager, WebSolutions",
        text: "The team's expertise in modern web technologies is evident in every aspect of our project. They delivered on time and within budget.",
      },
    ],
  },
  contacts: {
    title: "Get In Touch",
    form: {
      name: "Your Name",
      email: "Email Address",
      message: "Your Message",
      submit: "Send Message",
      success: "Thank you! Your message has been sent successfully.",
      error: "Please fill in all required fields correctly.",
    },
    info: {
      address: "123 Business Avenue, Tech City, TC 12345",
      email: "hello@yourcompany.com",
    },
  },
  footer: {
    rights: "© 2024 Your Company. All rights reserved.",
  },
};
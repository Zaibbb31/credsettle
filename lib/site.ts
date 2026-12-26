/** A WhatsApp chat with the team, with the first message already written. */
export const whatsapp = (message: string) => `https://wa.me/919289622596?text=${encodeURIComponent(message)}`;

/** The contact page, where every "book a call" button leads. What the button already knows is filled in there. */
export const contact = (about: { loan?: string; owed?: number } = {}) => {
  const query = new URLSearchParams(Object.entries(about).map(([key, value]) => [key, String(value)])).toString();
  return query ? `/contact-us?${query}` : "/contact-us";
};

/** Public company facts, as published on credsettle.com. */
export const SITE = {
  whatsapp: whatsapp("Hi, I want to book a free call about settling my loan."),
  googleReviews: "https://share.google/UGjkJ5UCd6UiyJ7A6",
  rating: "4.6/5",
  reviewCount: "2,000+",
  operator: "AMA Legal Solutions",
  phone: "+91 88002 26635",
  email: "info@credsettle.com",
  map: "https://maps.app.goo.gl/JCgKrU6LZSb2BDpS8",
  address: "4th Floor, 2493AP, Block G, Sushant Lok 2, Sector 57, Gurugram, Haryana 122001",
  linkedin: "https://www.linkedin.com/company/credsettle/",
  facebook: "https://www.facebook.com/people/CredSettle/61572589389799/",
  instagram: "https://www.instagram.com/credsettle/",
  privacy: "https://www.credsettle.com/privacy-policy",
  terms: "https://www.credsettle.com/terms-and-conditions",
};

/** Attributes for links that leave the site. */
export const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" };

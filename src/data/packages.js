const essentialFeatures = [
  "Up to 3 total website pages",
  "Professional responsive design",
  "Contact/enquiry form",
  "Click-to-call, email and WhatsApp buttons",
  "Social media links",
  "Domain connection and SSL/HTTPS setup",
  "Google Search Console and XML sitemap submission",
  "Basic on-page SEO",
  "Basic performance optimisation",
  "1 revision round",
  "Website launch",
  "14 days post-launch technical support",
];

const businessFeatures = [
  "Up to 6 total website pages",
  "Enhanced custom responsive design",
  "Portfolio, gallery or service showcase",
  "Multiple enquiry forms where required",
  "Click-to-call, email and WhatsApp buttons",
  "Social media links",
  "Conversion-focused calls-to-action",
  "Domain connection and SSL/HTTPS setup",
  "Google Search Console and XML sitemap submission",
  "Google Analytics setup",
  "Enhanced on-page SEO",
  "Up to 2 basic third-party integrations",
  "Subtle animations and interactions",
  "Enhanced performance optimisation",
  "2 revision rounds",
  "Website launch",
  "30 days post-launch technical support",
];

const professionalFeatures = [
  "Up to 10 total website pages",
  "Fully customised responsive design",
  "Advanced content and service showcase sections",
  "Advanced enquiry forms",
  "Click-to-call, email and WhatsApp buttons",
  "Social media links",
  "Conversion-focused calls-to-action",
  "Advanced animations and interactions",
  "Blog or CMS functionality within agreed scope",
  "Third-party integrations subject to technical assessment",
  "Domain connection and SSL/HTTPS setup",
  "Google Search Console and XML sitemap submission",
  "Google Analytics setup",
  "Advanced SEO foundations and structured data where appropriate",
  "Enhanced accessibility optimisation",
  "Advanced performance optimisation",
  "Priority project support",
  "3 revision rounds",
  "Website launch",
  "60 days post-launch technical support",
];

const packageDefinitions = [
  {
    name: "Essential",
    description: "Get your business online. A professional website that helps customers find your business, understand your services and contact you directly.",
    pages: "Up to 3 total pages",
    highlights: [
      "Up to 3 total website pages",
      "Professional responsive design",
      "Basic on-page SEO",
      "14 days post-launch technical support",
    ],
    features: essentialFeatures,
    includesHeading: "Included features",
  },
  {
    name: "Business",
    description: "Turn visitors into customers. A customised, conversion-focused website designed to build credibility, showcase your services and generate more enquiries.",
    pages: "Up to 6 total pages",
    badge: "Recommended",
    highlights: [
      "Up to 6 total website pages",
      "Enhanced custom design",
      "Google Analytics setup",
      "30 days post-launch technical support",
    ],
    features: businessFeatures,
    includesHeading: "Included features",
  },
  {
    name: "Professional",
    description: "Stand out from your competition. A premium, highly customised digital presence built around your business goals, brand and operational requirements.",
    pages: "Up to 10 total pages",
    highlights: [
      "Up to 10 total website pages",
      "Fully customised website design",
      "Advanced content and interactions",
      "60 days post-launch technical support",
    ],
    features: professionalFeatures,
    includesHeading: "Included features",
  },
];

export const pricing = {
  currencies: [
    { code: "USD", label: "United States / USD — US Dollar", symbol: "$", market: "United States" },
    { code: "GBP", label: "United Kingdom / GBP — British Pound", symbol: "£", market: "United Kingdom" },
    { code: "ZAR", label: "South Africa / ZAR — South African Rand", symbol: "R", market: "South Africa" },
  ],
  packages: {
    Essential: {
      USD: { setup: 477, monthly: 55 },
      GBP: { setup: 355, monthly: 44 },
      ZAR: { setup: 3500, monthly: 350 },
    },
    Business: {
      USD: { setup: 1148, monthly: 86 },
      GBP: { setup: 700, monthly: 55 },
      ZAR: { setup: 5550, monthly: 725 },
    },
    Professional: {
      USD: { setup: 1720, monthly: 130 },
      GBP: { setup: 1400, monthly: 79 },
      ZAR: { setup: 13000, monthly: 1350 },
    },
  },
  optionalServices: {
    additionalPage: { USD: 125, GBP: 95, ZAR: 1650 },
    copywriting: { USD: 75, GBP: 55, ZAR: 1000 },
    logo: { USD: 150, GBP: 115, ZAR: 2000 },
    booking: { USD: 250, GBP: 190, ZAR: 3300 },
    googleBusiness: { USD: 99, GBP: 75, ZAR: 1300 },
  },
  monthlyServices: {
    hosting: { USD: 15, GBP: 12, ZAR: 199 },
    care: { USD: 49, GBP: 39, ZAR: 649 },
    seo: { USD: 199, GBP: 149, ZAR: 2499 },
  },
};

const packages = packageDefinitions.map((definition) => ({
  ...definition,
  prices: pricing.packages[definition.name],
}));

export const currencies = pricing.currencies;
export function formatPrice(amount, currency) {
  return `${currency.symbol}${amount.toLocaleString("en-US")}`;
}

export default packages;

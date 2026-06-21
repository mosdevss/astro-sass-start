// services.ts
// Service catalogue for a South African web development agency.
// Prices are in South African Rand (ZAR), once-off unless marked "/month".
// Adjust currency formatting, VAT inclusion, and exact figures to match your business.

export interface ServiceTier {
  name: string;
  slug: string;
  price: number; // ZAR, once-off unless billingCycle is set
  billingCycle?: "once-off" | "monthly" | "annually";
  tagline: string;
  features: string[];
  bestFor: string;
}

export interface Service {
  id: string;
  title: string;
  slug?: string;
  description: string;
  whyChooseThis: string; // why a client would pick this SERVICE over the other two
  tiers: ServiceTier[];
}

export const services: Service[] = [
  {
    id: "web-design-development",
    slug: "web-design",
    title: "Website Design & Development",
    description:
      "Custom-built, responsive websites designed to establish your brand online, generate leads, and convert visitors into customers.",
    whyChooseThis:
      "Choose this if you need a brand-new website, a complete redesign, or a marketing/brochure site that showcases your business professionally. It's the right starting point for businesses that don't yet sell products online and primarily need visibility, credibility, and lead generation.",
    tiers: [
      {
        name: "Starter",
        slug: "starter",
        price: 8500,
        billingCycle: "once-off",
        tagline:
          "A clean, professional online presence for small businesses and personal brands.",
        features: [
          "Up to 5 pages (Home, About, Services, Contact, 1 extra)",
          "Mobile-responsive design",
          "Basic on-page SEO setup",
          "Contact form with email notifications",
          "1 round of design revisions",
          "Free domain connection (domain purchased separately)",
          "SSL certificate setup",
          "14-day post-launch support",
        ],
        bestFor:
          "Freelancers, consultants, and small businesses needing an online presence fast.",
      },
      {
        name: "Growth",
        slug: "growth",
        price: 22000,
        billingCycle: "once-off",
        tagline:
          "A stronger, more flexible site for growing businesses that need more functionality.",
        features: [
          "Up to 12 pages",
          "Custom UI/UX design (not template-based)",
          "Blog / news section with CMS access",
          "On-page SEO + Google Analytics & Search Console setup",
          "Booking/enquiry forms with conditional logic",
          "Basic copywriting assistance (up to 5 pages)",
          "3 rounds of design revisions",
          "30-day post-launch support",
        ],
        bestFor:
          "Established SMEs wanting a content-driven site with room to grow.",
      },
      {
        name: "Premium",
        slug: "premium",
        price: 45000,
        billingCycle: "once-off",
        tagline:
          "A fully bespoke, high-performance website for brands that need to stand out.",
        features: [
          "Unlimited pages",
          "Fully custom design with motion/interaction design",
          "Headless CMS or custom-built backend",
          "Advanced SEO strategy & technical SEO audit",
          "Multi-language support (optional)",
          "Performance optimisation (Core Web Vitals)",
          "Integration with CRM/marketing tools",
          "90-day post-launch support & dedicated project manager",
        ],
        bestFor:
          "Established brands, franchises, and companies where the website is a primary sales/marketing channel.",
      },
    ],
  },
  {
    id: "ecommerce-development",
    slug: "ecommerce",
    title: "E-Commerce Development",
    description:
      "Online stores built on platforms like Shopify, WooCommerce, or custom stacks, designed to sell products securely and efficiently.",
    whyChooseThis:
      "Choose this over a standard website when you need to sell products or services online and require shopping carts, secure payments, inventory management, and order fulfilment. It includes everything in website design plus the commerce layer.",
    tiers: [
      {
        name: "Starter Store",
        slug: "starter-store",
        price: 18000,
        billingCycle: "once-off",
        tagline:
          "A ready-to-sell online store for businesses launching their first storefront.",
        features: [
          "Up to 50 products",
          "Shopify or WooCommerce setup (platform of choice)",
          "Mobile-responsive storefront using a premium theme",
          "Payment gateway integration (PayFast, Yoco, or PayGate)",
          "Local courier/shipping setup (e.g. The Courier Guy, Paxi)",
          "Basic SEO & product page optimisation",
          "Order & inventory management training",
          "14-day post-launch support",
        ],
        bestFor: "New online sellers and small product-based businesses.",
      },
      {
        name: "Growth Store",
        slug: "growth-store",
        price: 38000,
        billingCycle: "once-off",
        tagline:
          "A customised store with marketing tools built in to scale sales.",
        features: [
          "Up to 250 products",
          "Custom theme design (not a stock template)",
          "Abandoned cart recovery & email marketing integration",
          "Discount codes, bundles, and upsell functionality",
          "Multi-currency / multi-payment gateway support",
          "Product review & rating system",
          "Advanced analytics & conversion tracking",
          "30-day post-launch support",
        ],
        bestFor:
          "Growing retailers needing marketing automation and a stronger brand presence.",
      },
      {
        name: "Enterprise Store",
        slug: "enterprise-store",
        price: 75000,
        billingCycle: "once-off",
        tagline:
          "A fully custom, scalable commerce platform for high-volume or complex catalogues.",
        features: [
          "Unlimited products & complex variant handling",
          "Custom-built or headless commerce (e.g. Shopify Plus, custom stack)",
          "ERP/accounting integration (e.g. Xero, Sage)",
          "Multi-warehouse / multi-vendor support",
          "Advanced security & PCI-DSS aligned checkout",
          "B2B pricing tiers & wholesale portals (optional)",
          "Dedicated load/performance testing",
          "90-day post-launch support & dedicated project manager",
        ],
        bestFor:
          "High-volume retailers, wholesalers, and businesses with complex catalogue or integration needs.",
      },
    ],
  },
  {
    id: "maintenance-support",
    slug: "maintenance",
    title: "Website Maintenance & Support",
    description:
      "Ongoing technical support, updates, security monitoring, and content changes to keep an existing website or store running smoothly.",
    whyChooseThis:
      "Choose this once your site is live and you need it kept secure, updated, and fast — without hiring an in-house developer. This is a recurring service, not a one-off build, and is often paired with either of the two services above.",
    tiers: [
      {
        name: "Essential",
        slug: "essential",
        price: 1200,
        billingCycle: "monthly",
        tagline: "Keep your site online, secure, and up to date.",
        features: [
          "Core/plugin/theme updates",
          "Daily automated backups",
          "Uptime monitoring",
          "Security scans & malware monitoring",
          "1 hour of content changes per month",
          "Email support (48-hour response time)",
        ],
        bestFor:
          "Small business sites that need basic upkeep and peace of mind.",
      },
      {
        name: "Business",
        slug: "business",
        price: 2800,
        billingCycle: "monthly",
        tagline:
          "Proactive support with room for regular content and design updates.",
        features: [
          "Everything in Essential",
          "4 hours of content/design changes per month",
          "Monthly performance & speed optimisation",
          "SEO health check-ins (monthly report)",
          "Priority email & WhatsApp support (24-hour response time)",
          "Quarterly strategy call",
        ],
        bestFor:
          "Active businesses that regularly update content or run promotions.",
      },
      {
        name: "Premium Care",
        slug: "premium-care",
        price: 5500,
        billingCycle: "monthly",
        tagline:
          "Hands-off, fully managed care for business-critical websites and stores.",
        features: [
          "Everything in Business",
          "10 hours of development/content work per month",
          "Same-day priority support (business hours)",
          "Dedicated account manager",
          "Staging environment for safe testing of changes",
          "Monthly analytics & growth recommendations report",
          "Emergency/after-hours support included",
        ],
        bestFor:
          "E-commerce stores and lead-generation sites where downtime directly costs revenue.",
      },
    ],
  },
];

export default services;

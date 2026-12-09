import { VisibilityPackage, PowerProduct, CaseStudy } from "./types";

export const SITE_CONFIG = {
  name: "Peasiah Solutions",
  legalName: "Peasiah Solutions Enterprise",
  tagline: "Be Seen. Stay Powered.",
  description:
    "Precision digital brand presence that wins high-value clients, backed by enterprise-grade build-on-demand power systems engineered for Nigerian business resilience.",
  domain: "peasiahsolutions.com.ng",
  officialUrl: "https://peasiahsolutions.com.ng",
  whatsappNumber: "08066726631",
  whatsappNumberInt: "+2348066726631",
  whatsappUrl: "https://wa.me/2348066726631",
  email: "info@peasiahsolutions.com.ng",
  location: "Lagos State, Nigeria",
  coverage: "Nationwide Logistics: All 36 States + Abuja FCT",
  hours: "Monday – Saturday: 8:00 AM – 6:00 PM (WAT)",
};

export const NIGERIAN_STATES: string[] = [
  "Abia State",
  "Adamawa State",
  "Akwa Ibom State",
  "Anambra State",
  "Bauchi State",
  "Bayelsa State",
  "Benue State",
  "Borno State",
  "Cross River State",
  "Delta State",
  "Ebonyi State",
  "Edo State",
  "Ekiti State",
  "Enugu State",
  "FCT (Abuja)",
  "Gombe State",
  "Imo State",
  "Jigawa State",
  "Kaduna State",
  "Kano State",
  "Katsina State",
  "Kebbi State",
  "Kogi State",
  "Kwara State",
  "Lagos State",
  "Nasarawa State",
  "Niger State",
  "Ogun State",
  "Ondo State",
  "Osun State",
  "Oyo State",
  "Plateau State",
  "Rivers State",
  "Sokoto State",
  "Taraba State",
  "Yobe State",
  "Zamfara State",
];

export interface VisibilityServiceItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  image: string;
  deliverables: string[];
  outcomes: string[];
  turnaround: string;
  idealFor: string;
  whatsappMessage: string;
}

export const VISIBILITY_SERVICES: VisibilityServiceItem[] = [
  {
    slug: "brand-identity",
    number: "01",
    title: "Brand Identity",
    shortTitle: "Brand Identity",
    summary:
      "Authoritative visual systems that make corporate buyers trust your business on sight.",
    description:
      "We build cohesive, memorable brand identities engineered for Nigerian and international enterprise markets — from primary marks to strict usage guidelines and real-world asset mockups.",
    image: "/images/scenes/scene-02-brand.jpg",
    deliverables: [
      "Logo design",
      "Brand identity guideline",
      "Mockups / Brand Asset designs",
    ],
    outcomes: [
      "Instant visual authority in corporate proposals and tenders",
      "Consistent color, typography, and mark usage across print and digital",
      "Production-ready vector source files (SVG, PDF, PNG)",
    ],
    turnaround: "5 – 8 Business Days",
    idealFor: "New ventures, rebranding SMEs, and B2B firms pitching institutional clients.",
    whatsappMessage:
      "Hello Peasiah Solutions, I would like to inquire about your Brand Identity service.",
  },
  {
    slug: "social-media-kit",
    number: "02",
    title: "SOCIAL MEDIA KIT",
    shortTitle: "Social Media Kit",
    summary:
      "Scroll-stopping visual templates, carousels, and short-form edits built for daily commercial consistency.",
    description:
      "Stop posting inconsistent graphics that dilute your brand value. We equip your team with cohesive still templates, multi-slide educational carousels, and dynamic reel/video edits.",
    image: "/images/scenes/social-media.png",
    deliverables: [
      "Still graphics",
      "Carousels",
      "Reels / video graphics / edits",
    ],
    outcomes: [
      "Unified feed aesthetics across Instagram, LinkedIn, and X",
      "Editable templates your internal team can reuse in minutes",
      "Higher audience retention on product demos and announcements",
    ],
    turnaround: "5 – 7 Business Days",
    idealFor: "Consumer brands, service agencies, and founders building active social pipelines.",
    whatsappMessage:
      "Hello Peasiah Solutions, I would like to inquire about your Social Media Kit service.",
  },
  {
    slug: "motion-graphics",
    number: "03",
    title: "Motion Graphics",
    shortTitle: "Motion Graphics",
    summary:
      "High-impact animated explainers, logo reveals, and UI motion that communicate complex value in seconds.",
    description:
      "Static visuals can't always explain what your product does. Our motion division produces crisp explainer videos, executive title reveals, and interactive UI/app animations.",
    image: "/images/scenes/motion-graphics.gif",
    deliverables: [
      "Explainer videos",
      "Logo / Title reveal",
      "UI & App animation",
    ],
    outcomes: [
      "Clear product storytelling for pitch decks, ads, and landing pages",
      "Broadcast-grade brand intros and event screen loops",
      "Engaging software/app walkthroughs before or after launch",
    ],
    turnaround: "7 – 12 Business Days",
    idealFor: "Tech startups, fintechs, product launches, and corporate presentations.",
    whatsappMessage:
      "Hello Peasiah Solutions, I would like to inquire about your Motion Graphics service.",
  },
  {
    slug: "web-app-development",
    number: "04",
    title: "Web/App Development",
    shortTitle: "Web/App Development",
    summary:
      "Fast, conversion-engineered websites, multi-page platforms, e-commerce systems, and cross-platform apps.",
    description:
      "We engineer zero-bloat digital platforms tuned for Nigerian mobile networks — from high-converting static sites to full CMS/e-commerce platforms, native/cross-platform mobile apps, and desktop software.",
    image: "/images/scenes/scene-04-mobile.jpg",
    deliverables: [
      "Static Websites",
      "Dynamic & Multi-Page Applications (MPAs) / CMS & E-Commerce Platforms",
      "Native / Cross-Platform App development",
      "Hybrid / Desktop App development",
    ],
    outcomes: [
      "Sub-2s load performance on 3G/4G mobile connections",
      "Native WhatsApp lead routing and conversion telemetry",
      "Scalable architecture built with modern Next.js, React, and cloud edge hosting",
    ],
    turnaround: "7 – 21 Business Days",
    idealFor: "Growth-stage companies, e-commerce operators, and enterprises replacing outdated sites.",
    whatsappMessage:
      "Hello Peasiah Solutions, I would like to inquire about your Web/App Development service.",
  },
  {
    slug: "digital-marketing",
    number: "05",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    summary:
      "Data-backed paid media, funnel telemetry, and targeted commercial lead generation that drives measurable enquiries.",
    description:
      "Visibility without distribution leaves revenue on the table. We structure paid media campaigns, Meta/GA4 conversion tracking, and targeted B2B/B2C funnels that turn ad spend into qualified WhatsApp and web enquiries.",
    image: "/images/scenes/scene-05-platformss.png",
    deliverables: [
      "Campaign Strategy & Paid Media",
      "Conversion Funnel & Telemetry",
      "Targeted Commercial Lead Generation",
    ],
    outcomes: [
      "Full visibility into which campaigns and creatives drive real leads",
      "Lower cost-per-enquiry through structured landing page alignment",
      "Consistent commercial pipeline across Lagos, Abuja, Port Harcourt, and nationwide",
    ],
    turnaround: "Ongoing / 14-Day Sprint Setup",
    idealFor: "Businesses ready to scale inbound enquiries and track ROI on ad spend.",
    whatsappMessage:
      "Hello Peasiah Solutions, I would like to inquire about your Digital Marketing service.",
  },
];

export const VISIBILITY_PACKAGES: VisibilityPackage[] = [
  {
    id: "core",
    name: "Visibility Core",
    tagline: "Essential Market Entry for Consultants & Emerging Firms",
    description:
      "Engineered for independent consultants, professional practices, and early-stage ventures requiring immediate institutional credibility to win contracts.",
    priceFormatted: "₦120,000",
    priceSubtext: "Flat Contract Baseline",
    turnaround: "7 – 10 Business Days",
    isPopular: false,
    inclusions: [
      "Full Vector Logo Suite (Primary & Horizontal marks)",
      "High-Conversion Mobile-First Landing Page",
      "Direct WhatsApp Conversion Engine with pre-filled triggers",
      "Social Media Identity Starter Kit (Headers & 6 Post Templates)",
      "Domain DNS Setup, Cloudflare Security & SSL Certificate",
      "7-Day Critical Post-Deployment Support Window",
    ],
    deliverables: [
      {
        title: "Full Brand Identity System",
        desc: "Master vector logo suite, color token specifications, and typography hierarchy guide.",
      },
      {
        title: "Conversion Landing Page",
        desc: "Single-page responsive digital platform optimized for sub-1.8s Nigerian mobile bandwidth (MTN, Airtel, Glo).",
      },
      {
        title: "WhatsApp Direct Sales Lead Engine",
        desc: "Direct zero-friction buyer engagement hooks configured to route leads into your executive chat directly.",
      },
      {
        title: "Core Social Media Asset Kit",
        desc: "Standardized avatars, high-resolution LinkedIn/X banners, and 6 editable Canva/Figma templates.",
      },
      {
        title: "Deployment & DNS Verification",
        desc: "Hands-on domain verification, SSL certificate lock, and fast cloud edge deployment.",
      },
    ],
    exclusions: [
      "Multi-page platforms (Restricted strictly to 1 unified high-conversion landing page)",
      "Custom CMS or complex database / client login portal",
      "Meta Pixel custom event funnels & deep analytics attribution",
    ],
    whatsappMessage:
      "Hello Peasiah Solutions, I would like to enquire about the Visibility Core Package (₦120,000).",
  },
  {
    id: "growth",
    name: "Visibility Growth",
    tagline: "Comprehensive Platform for Expanding Nigerian Businesses",
    description:
      "A complete multi-section corporate digital footprint engineered for commercial institutions, legal practices, engineering firms, and multi-location enterprises.",
    priceFormatted: "₦180,000 – ₦220,000",
    priceSubtext: "Structured Rollout Sprint",
    turnaround: "14 – 21 Business Days",
    isPopular: true,
    inclusions: [
      "Multi-Section Corporate Presence (Up to 6 Distinct Pages)",
      "Comprehensive Brand Style Guide & Corporate Identity Rulebook",
      "Meta Pixel & Google Analytics 4 Custom Event Telemetry",
      "Segmented WhatsApp Inquiry Routing (Sales, Tenders, Support)",
      "Complete Digital Stationery Kit (Letterhead, Invoice PDF, Pitch Deck)",
      "30-Day Post-Launch SLA Warranty & Maintenance",
    ],
    deliverables: [
      {
        title: "Multi-Section Corporate Presence",
        desc: "Dedicated Home, Services Catalog, Case Studies, Leadership profile, and Contact routing pages.",
      },
      {
        title: "Meta Pixel & Google Analytics 4 Telemetry",
        desc: "Event-level conversion tracking to measure marketing return-on-ad-spend (ROAS) and cost-per-acquisition.",
      },
      {
        title: "Segmented WhatsApp Inquiry Architecture",
        desc: "Conditional routing separating customer service, formal RFP tenders, and executive consultations.",
      },
      {
        title: "Complete Digital Stationery & Pitch Deck",
        desc: "Print-ready corporate letterhead PDF, branded invoice/receipt layout, and executive pitch deck template.",
      },
      {
        title: "30-Day Post-Launch SLA Warranty",
        desc: "Continuous speed monitoring, copy adjustments, and priority technical support.",
      },
    ],
    exclusions: [
      "Complex multi-vendor transactional databases or bespoke ERP software coding",
      "Recurring paid advertising campaign management or daily social media retainers",
    ],
    whatsappMessage:
      "Hello Peasiah Solutions, I would like to enquire about the Visibility Growth Package (₦180,000 – ₦220,000).",
  },
  {
    id: "enterprise",
    name: "Custom Enterprise",
    tagline: "Bespoke Multi-Division Brand & Digital Architecture",
    description:
      "Tailored for established corporations, multi-branch groups, and institutional bids requiring custom web apps, multi-brand guidelines, and ongoing creative direction.",
    priceFormatted: "₦250,000+",
    priceSubtext: "Custom Milestone Contract",
    turnaround: "21 – 30+ Business Days",
    isPopular: false,
    inclusions: [
      "Everything in Visibility Growth Package",
      "Full Enterprise Brand Book & Multi-Channel Asset Library",
      "Custom Web Platform, Interactive Tools & CMS Architecture",
      "Executive Pitch Decks, Profiles & Tender Documentation",
      "Dedicated Creative & Engineering Consultation",
      "60-Day Priority SLA & Performance Optimization",
    ],
    deliverables: [
      {
        title: "Enterprise Brand Architecture",
        desc: "Comprehensive identity rules, sub-brand systems, and print/digital production masters.",
      },
      {
        title: "Custom Web & Conversion Systems",
        desc: "Bespoke multi-page web platform with interactive calculators, portals, or custom integrations.",
      },
      {
        title: "Institutional Tender & Pitch Suite",
        desc: "Board-ready company profiles, capability statements, and investor presentation decks.",
      },
      {
        title: "60-Day Priority Engineering SLA",
        desc: "Dedicated post-launch support, analytics review, and iterative optimization.",
      },
    ],
    exclusions: [
      "Third-party paid media ad spend & external software licensing fees",
    ],
    whatsappMessage:
      "Hello Peasiah Solutions, I would like to enquire about a Custom Enterprise Visibility Engagement (₦250,000+).",
  },
];

export const POWER_PRODUCTS: PowerProduct[] = [
  {
    id: "solar-generators",
    section: "systems",
    categoryNumber: "01",
    categoryLabel: "INTEGRATED MICRO-PLANTS",
    badge: "Built on Order",
    badgeVariant: "primary",
    title: "Solar Generators (Modular)",
    tagline: "Self-contained hybrid clean generation units",
    description:
      "Houses internal MPPT solar charge controllers, pure sine wave power stages, and clean AC/DC outputs. Built on request from compact portable setups to heavy-duty executive and commercial backup.",
    image: "/power/solar-generator.png",
    imageAlt: "Modular solar generator system with MPPT controller and digital monitoring display",
    specs: [
      { label: "Capacity Range", value: "Custom-sized (<1kVA to 10kVA+ & beyond)" },
      { label: "Solar Input", value: "Sized to your PV array (Low to High-voltage MPPT)" },
      { label: "Output Quality", value: "Clean Regulated Pure Sine Wave (<3% THD)" },
      { label: "Build & Delivery", value: "Built on Request • Shipped Nationwide" },
    ],
  },
  {
    id: "battery-builds",
    section: "systems",
    categoryNumber: "02",
    categoryLabel: "CELL FABRICATION",
    badge: "Built on Order",
    badgeVariant: "primary",
    title: "Custom Battery Builds",
    tagline: "Bespoke Grade-A LiFePO4 & Lithium-ion battery banks",
    description:
      "Custom-built lithium packs assembled to your exact voltage, capacity (Ah/Wh), and physical dimensions—complete with Smart BMS protection, active balancing, and heavy-duty busbars.",
    image: "/power/custom-battery-build.png",
    imageAlt: "Custom assembled LiFePO4 and Lithium-ion battery bank with smart BMS",
    specs: [
      { label: "Chemistry", value: "Grade-A LiFePO4 / Lithium-ion Cells" },
      { label: "Voltage & Capacity", value: "Custom 12V, 24V, 36V, 48V+ (Any Ah rating)" },
      { label: "BMS & Lifespan", value: "Smart BMS Protection • Up to 6,000+ Cycles" },
      { label: "Build & Delivery", value: "Built on Request • Shipped Nationwide" },
    ],
  },
  {
    id: "power-banks",
    section: "systems",
    categoryNumber: "03",
    categoryLabel: "FIELD REPOSITORIES",
    badge: "Built on Order",
    badgeVariant: "primary",
    title: "Mobile Power Banks (Field-Ready)",
    tagline: "Custom-capacity laptop, router & field power reserves",
    description:
      "Durable, custom-sized portable power banks built to keep phones, laptops, Starlink routers, and field gear running during grid downtime—available in compact everyday sizes or massive multi-device capacities.",
    image: "/power/mobile-power-banks.png",
    imageAlt: "Ruggedized aluminum laptop and field power bank with USB-C PD and DC outputs",
    specs: [
      { label: "Capacity Range", value: "Custom-built (Compact everyday to 60,000mAh+)" },
      { label: "Output Ports", value: "High-speed USB-C PD, DC & custom voltage outputs" },
      { label: "Enclosure", value: "Ruggedized Aluminum / Custom Protective Casing" },
      { label: "Build & Delivery", value: "Built on Request • Shipped Nationwide" },
    ],
  },
  {
    id: "bicycle-conversion",
    section: "systems",
    categoryNumber: "04",
    categoryLabel: "TURNKEY EV RETROFIT",
    badge: "Full Conversion Service",
    badgeVariant: "primary",
    title: "Bicycle-to-E-Bike Full Conversion",
    tagline: "Convert your existing manual bicycle into a dual-mode electric bike",
    description:
      "Bring your standard manual bicycle, and we convert it into a versatile electric commuter. We supply and install the motor, controller, throttle, pedal-assist sensor, and a custom-built lithium battery pack—letting you ride on pure electric power, pedal-assist, or normal manual pedaling anytime.",
    image: "/power/bicycle.png",
    imageAlt: "Manual bicycle converted into a dual-mode electric commuter with motor and battery pack",
    specs: [
      { label: "Service Scope", value: "Full Conversion (Motor, Controls & Custom Battery)" },
      { label: "Motor & Power", value: "Custom-sized 250W to 1000W+ (24V, 36V, 48V+)" },
      { label: "Ride Modes", value: "Electric Throttle, Pedal-Assist (PAS) & Manual Pedaling" },
      { label: "Delivery", value: "Client Bike Retrofit • Nationwide Dispatch Available" },
    ],
  },
  {
    id: "e-bike-battery-packs",
    section: "battery-packs",
    categoryNumber: "05",
    categoryLabel: "E-BIKE BATTERY PACKS",
    badge: "Battery Pack Only",
    badgeVariant: "amber",
    title: "Battery Packs for Electric Commute Bikes (E-Bikes)",
    tagline: "High-discharge replacement & extended-range e-bike batteries",
    description:
      "Custom lithium battery packs built to fit your existing e-bike frame, downtube, or rear rack. Engineered for high discharge rates, longer delivery routes, and Nigerian road durability.",
    image: "/power/electric-bike.png",
    imageAlt: "Custom high-discharge lithium battery pack for electric commute bikes",
    specs: [
      { label: "Supply Scope", value: "Battery Pack Only (No bicycles sold)" },
      { label: "Voltage & Size", value: "Custom 24V, 36V, 48V, 60V+ (Sized to your frame)" },
      { label: "Performance", value: "High-discharge cells for extended range & torque" },
      { label: "Build & Delivery", value: "Built on Request • Shipped Nationwide" },
    ],
  },
  {
    id: "fan-ups-battery-packs",
    section: "battery-packs",
    categoryNumber: "06",
    categoryLabel: "BACKUP DEVICE PACKS",
    badge: "Battery Pack Only",
    badgeVariant: "amber",
    title: "Battery Packs for Rechargeable Fans & UPS Systems",
    tagline: "Drop-in lithium replacements for fans, POS, routers & UPS units",
    description:
      "Upgrade weak lead-acid batteries inside your rechargeable standing fans, mini-UPS devices, or online server UPS systems with long-lasting custom lithium packs.",
    image: "/power/rechargeable-fan-ups.png",
    imageAlt: "Custom drop-in lithium battery packs for rechargeable fans and UPS systems",
    specs: [
      { label: "Supply Scope", value: "Battery Pack Only (No fans or UPS units sold)" },
      { label: "Voltage Options", value: "6V, 12V, 24V, 48V+ (Drop-in or external pack)" },
      { label: "Advantage", value: "2x–4x longer runtime & lifespan than lead-acid" },
      { label: "Build & Delivery", value: "Built on Request • Shipped Nationwide" },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "apex-synergy",
    title: "Apex Synergy Advisory",
    clientSubtitle: "Business Consulting & Deal Advisory",
    location: "Victoria Island, Lagos",
    packageUsed: "Visibility Growth",
    category: "visibility",
    engagementRef: "PS-2024-VI-08",
    turnaroundOrDuration: "14 Days",
    heroImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    heroImageAlt:
      "Apex Synergy Advisory modern boardroom in Victoria Island Lagos",
    platformHighlight:
      "Fast mobile website with direct WhatsApp routing for busy business owners.",
    keyMetricHighlight: { value: "+240%", label: "More Serious Client Enquiries" },
    challenge: {
      headline: "Outdated Website Costing Big Deals",
      details:
        "Apex had an old, slow website that broke on mobile phones. Serious corporate clients couldn't easily reach them on WhatsApp, causing them to lose valuable business leads every quarter.",
      systemicIssue: "Problem: Hard to contact and looked unprofessional on phones.",
    },
    scopeDelivered: {
      headline: "Complete Brand & Website Refresh",
      items: [
        "Clean new logo, brand colors, and easy-to-read company fonts.",
        "Fast mobile website that opens in under 1 second on Nigerian mobile data.",
        "Direct WhatsApp button that sends client enquiries straight to the lead partner.",
        "Tracking setup so they can see which posts and ads bring real enquiries.",
      ],
      statusBadge: "COMPLETED IN 14 DAYS",
    },
    outcomeAndEvidence: {
      metricValue: "+240% More Leads",
      headline: "Faster Replies & More Corporate Clients",
      details:
        "Qualified business enquiries more than tripled within 60 days of launch. Reply time dropped from 3 days to under 45 minutes via direct WhatsApp routing.",
      proofSummary: "Result: More paying clients with zero wasted ad spend.",
    },
    isIllustrative: true,
  },
  {
    id: "medpulse-logistics",
    title: "MedPulse Diagnostic Logistics",
    clientSubtitle: "Medical Courier & Lab Sample Delivery",
    location: "Central Business District, Abuja, FCT",
    packageUsed: "Visibility Core",
    category: "visibility",
    engagementRef: "PS-2024-FCT-11",
    turnaroundOrDuration: "10 Days",
    heroImage:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    heroImageAlt: "MedPulse medical delivery fleet in Abuja FCT",
    platformHighlight:
      "Simple online company profile showing safety certificates and service standards.",
    keyMetricHighlight: { value: "100%", label: "Hospital Contract Approval" },
    challenge: {
      headline: "Losing Contracts Because of No Website",
      details:
        "MedPulse only used paper company profiles and email. Major hospitals in Abuja kept picking other companies because MedPulse had no professional website to verify their credibility.",
      systemicIssue: "Problem: No online presence to back up their proposals.",
    },
    scopeDelivered: {
      headline: "Clean 1-Page Business Website",
      items: [
        "10-day brand refresh built around medical safety and reliability.",
        "Single-page website showcasing their safety certificates and service standards.",
        "Clear pricing and temperature-controlled delivery details.",
        "Direct WhatsApp link for quick lab pickup bookings.",
      ],
      statusBadge: "DELIVERED ON DAY 10",
    },
    outcomeAndEvidence: {
      metricValue: "4 New Retainers",
      headline: "Won Hospital & Lab Contracts Fast",
      details:
        "MedPulse signed 4 major hospital and lab contracts within 30 days of launching their site, passing every background check without delays.",
      proofSummary: "Result: ₦14.2M in new yearly contracts.",
    },
    isIllustrative: true,
  },
  {
    id: "horizon-cold-storage",
    title: "Horizon Agri-Cold Storage",
    clientSubtitle: "Farm Produce Cold Storage",
    location: "Sagamu, Ogun State",
    packageUsed: "Power Hardware Supply",
    category: "power",
    engagementRef: "PS-PWR-OG-03",
    turnaroundOrDuration: "72-Hour Test + Delivery",
    heroImage:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    heroImageAlt:
      "Horizon Agri-Cold custom battery bank setup in Ogun State",
    platformHighlight:
      "4 custom 48V 200Ah battery banks tested for 72 hours before delivery.",
    keyMetricHighlight: { value: "100%", label: "Verified Battery Capacity" },
    challenge: {
      headline: "Power Cuts Threatening Farm Produce",
      details:
        "Frequent grid blackouts put ₦30M+ worth of fresh farm produce at risk every week. Previous local sellers supplied weak used batteries that died early.",
      systemicIssue: "Problem: Unreliable battery sellers with no real testing.",
    },
    scopeDelivered: {
      headline: "Tested Battery Banks Delivered to Site",
      items: [
        "Built 4 custom 48V 200Ah battery banks using Grade-A Lithium & NMC cells.",
        "Ran a 72-hour full load test in our Lagos workshop before shipping.",
        "Safely packed in wooden crates and delivered straight to their Sagamu gate.",
        "The client's own site electrician handled final connection on-site.",
      ],
      statusBadge: "TESTED & DELIVERED",
    },
    outcomeAndEvidence: {
      metricValue: "0 Hours Downtime",
      headline: "No Spoiled Produce in 9 Months",
      details:
        "Their cold rooms stayed running through multiple national grid blackouts with zero produce lost and strong battery health after 9 months of daily use.",
      proofSummary: "Result: Safe delivery and reliable daily backup power.",
    },
    isIllustrative: true,
  },
];

export const SERVICE_BOUNDARY_TEXT = {
  short: "PRODUCT SUPPLY & SHIPPING ONLY. Peasiah Solutions does NOT install or provide on-site services.",
  detailed:
    "Peasiah Solutions engineers, validates, and dispatches high-grade power equipment across Nigeria. We strictly DO NOT INSTALL, COMMISSION, WIRE, OR PROVIDE ON-SITE TECHNICAL SERVICES. Corporate and individual buyers arrange their own certified local electrical installation.",
};

export const PROTOCOL_STEPS = [
  {
    step: "01",
    title: "Audit & Clear Fixed Quote",
    description:
      "We evaluate your brand positioning or calculate your exact power hardware parameters. You receive an itemized proposal with guaranteed milestone pricing and zero surprise invoice creep.",
    deliverable: "Deliverable: Strategic Scope Agreement",
  },
  {
    step: "02",
    title: "Engineering & Quality Assurance Check",
    description:
      "Digital systems are built on private staging environments; power hardware undergoes physical voltage benchmarking, cell resistance pairing, and serial authentication in Lagos.",
    deliverable: "Deliverable: Dual Quality Assurance Pass",
  },
  {
    step: "03",
    title: "Handover & Insured Freight",
    description:
      "Digital assets, DNS controls, and vector files are handed over with complete administrative sovereignty. Hardware is crated and shipped via tracked regional logistics to all 36 states.",
    deliverable: "Deliverable: Complete Ownership & Waybill Key",
  },
];

export interface WorkCaseStudyItem {
  slug: string;
  title: string;
  discipline: string;
  industry: string;
  heroSubtitle: string;
  shortDescription: string;
  resultHighlight?: string;
  tags: string[];
  coverImage: string;
  gallery: Array<{ src: string; caption: string }>;
  challenge: string;
  solution: string;
  deliverables: string[];
  outcomeTitle: string;
  outcomePoints: string[];
  note?: string;
  liveUrl?: string;
}

export const WORK_CASE_STUDIES: WorkCaseStudyItem[] = [
  {
    slug: "bigti",
    title: "BIGTI",
    discipline: "Brand Guidelines",
    industry: "Community & Service Brand",
    heroSubtitle: "BIGTI — Brand Identity Design | Community & Service Brand",
    shortDescription:
      "A distinctive identity combining letter B, checkmark, and circle to communicate reliability, community, and excellence.",
    tags: ["Logo Design", "Brand System", "Guidelines"],
    coverImage: "/images/works/bigti/shot-01.jpg",
    gallery: [
      { src: "/images/works/bigti/shot-01.jpg", caption: "Primary brand mark & logo derivation" },
      { src: "/images/works/bigti/shot-02.jpg", caption: "Logo variations & construction grid" },
      { src: "/images/works/bigti/shot-03.jpg", caption: "Colour (#00579E + #FD7702) & typography board" },
      { src: "/images/works/bigti/shot-04.jpg", caption: "Brand patterns & stationery applications" },
      { src: "/images/works/bigti/shot-05.jpg", caption: "Merchandise & packaging mockups" },
    ],
    challenge:
      "BIGTI needed a distinctive yet simple visual identity that could communicate reliability, community, and excellence across digital platforms and physical merchandise.",
    solution:
      "We created a custom logomark that intelligently combines the letter “B”, a check mark (representing perfection and exact service), and a circle (symbolizing community and accessibility). The system is flexible, memorable, and easy to apply.",
    deliverables: [
      "Primary logo & logomark variations",
      "Colour system (Blue #00579E + Orange #FD7702)",
      "Typography system",
      "Brand patterns",
      "Application mockups (bags, apparel, bottles, packaging)",
    ],
    outcomeTitle: "Outcome",
    outcomePoints: [
      "A clean, scalable identity that positions BIGTI as both professional and community-driven.",
    ],
  },
  {
    slug: "design-identity",
    title: "Design Identity",
    discipline: "Brand Guidelines",
    industry: "Creative Studio",
    heroSubtitle: "Design Identity — Brand Identity System | Creative Studio · December 2021",
    shortDescription:
      "Bold studio identity reflecting creativity and timeless design solutions through a dynamic “D” mark.",
    tags: ["Logo Design", "Brand Guidelines", "Creative Studio"],
    coverImage: "/images/works/design-identity/page-01.jpg",
    gallery: [
      { src: "/images/works/design-identity/page-02.jpg", caption: "Logo concept & pencil motif construction" },
      { src: "/images/works/design-identity/page-03.jpg", caption: "Final logo lockups & spacing rules" },
      { src: "/images/works/design-identity/page-04.jpg", caption: "Colour psychology & usage rules" },
      { src: "/images/works/design-identity/page-05.jpg", caption: "Typography hierarchy & digital/print applications" },
      { src: "/images/works/design-identity/page-06.jpg", caption: "Extended brand identity showcase & collateral" },
    ],
    challenge:
      "As a design studio offering graphics, product design, and motion graphics, Design Identity needed a strong identity that reflected creativity and timeless solutions.",
    solution:
      "We developed a bold identity centered on a dynamic “D” mark integrated with a pencil motif — symbolizing the creative process. A high-contrast black and orange palette reinforces energy and professionalism.",
    deliverables: [
      "Full logo system",
      "Brand guidelines document",
      "Colour psychology & usage rules",
      "Typography hierarchy",
      "Visual language for digital and print",
    ],
    outcomeTitle: "Outcome",
    outcomePoints: [
      "A distinctive studio brand that clearly communicates creativity and positions Design Identity as a serious creative partner.",
    ],
  },
  {
    slug: "kuoma-hq",
    title: "Kuoma HQ",
    discipline: "Brand Guidelines",
    industry: "Film Production",
    heroSubtitle: "Kuoma HQ — Brand Identity Design | Film Production · “…Beyond entertainment”",
    shortDescription:
      "Cinematic identity for a film production company focused on original, sophisticated storytelling.",
    tags: ["Logo Design", "Brand System", "Entertainment"],
    coverImage: "/images/works/kuoma-hq/page-01.jpg",
    gallery: [
      { src: "/images/works/kuoma-hq/page-02.jpg", caption: "Play-button concept development & K-mark" },
      { src: "/images/works/kuoma-hq/page-03.jpg", caption: "Logo on dark cinematic backgrounds" },
      { src: "/images/works/kuoma-hq/page-04.jpg", caption: "Brand guidelines spreads & gold palette" },
      { src: "/images/works/kuoma-hq/page-05.jpg", caption: "Film-style & promotional applications" },
      { src: "/images/works/kuoma-hq/page-06.jpg", caption: "Studio merchandise & production stationery" },
    ],
    challenge:
      "Kuoma HQ needed an identity that felt original, sophisticated, and cinematic while remaining versatile for digital platforms and promotional materials.",
    solution:
      "We designed a sharp modern logomark that combines a stylized “K” with a play-button motif — directly referencing film and storytelling. A refined black and gold palette conveys sophistication and ambition.",
    deliverables: [
      "Primary logo & logomark",
      "Full brand guidelines",
      "Colour system",
      "Typography",
      "Application examples",
    ],
    outcomeTitle: "Outcome",
    outcomePoints: [
      "A cinematic and professional identity that positions Kuoma HQ as a serious player in quality storytelling and documentary production.",
    ],
  },
  {
    slug: "unique-sofas",
    title: "Unique Sofas & Interior Designs",
    discipline: "Brand Guidelines",
    industry: "Furniture & Interior",
    heroSubtitle: "Unique Sofas & Interior Designs — Brand Identity | Furniture & Interior Design",
    shortDescription:
      "Elegant luxury identity built around a refined “U” mark for a premium furniture and interior brand.",
    tags: ["Logo Design", "Brand Guidelines", "Luxury"],
    coverImage: "/images/works/unique-sofas/shot-01.jpg",
    gallery: [
      { src: "/images/works/unique-sofas/shot-01.jpg", caption: "Luxury furniture identity & hero lockup" },
      { src: "/images/works/unique-sofas/shot-02.jpg", caption: "Refined “U” logomark & chair-inspired curves" },
      { src: "/images/works/unique-sofas/shot-03.jpg", caption: "Colour (#0F0906 + #EC5800) & typography (Cinzel Decorative + Poppins)" },
      { src: "/images/works/unique-sofas/shot-04.jpg", caption: "Pattern close-ups & brand elements" },
      { src: "/images/works/unique-sofas/shot-05.jpg", caption: "Lifestyle & packaging mockups" },
    ],
    challenge:
      "The brand needed an elegant identity that communicated luxury, craftsmanship, and sophistication in a competitive furniture market.",
    solution:
      "We created a refined logomark based on the letter “U”, incorporating subtle chair-inspired curves and thin elegant strokes. The system uses a rich black and persimmon orange palette to balance luxury with warmth.",
    deliverables: [
      "Primary logo and logomark variations",
      "Full brand guidelines",
      "Colour system (#0F0906 + #EC5800)",
      "Typography (Cinzel Decorative + Poppins)",
      "Pattern system and merchandise applications",
    ],
    outcomeTitle: "Outcome",
    outcomePoints: [
      "A premium, timeless identity that elevates the brand’s perception across packaging, store materials, and digital platforms.",
    ],
  },
  {
    slug: "xc-global",
    title: "XC Global",
    discipline: "Brand Guidelines",
    industry: "Marketing & Talent Solutions",
    heroSubtitle: "XC Global — Brand Guidelines & Identity System | Marketing & Talent Solutions · June 2026",
    shortDescription:
      "Professional brand system that elevated visibility and perception for a growth-focused African company.",
    resultHighlight: "Profile visits grew from 1–2 to 10+ daily",
    tags: ["Brand Guidelines", "Logo System", "B2B"],
    coverImage: "/images/works/xc-global/page-01.jpg",
    gallery: [
      { src: "/images/works/xc-global/page-02.jpg", caption: "Brand guidelines overview & positioning" },
      { src: "/images/works/xc-global/page-03.jpg", caption: "Logo variations & clearspace rules" },
      { src: "/images/works/xc-global/page-04.jpg", caption: "Colour palette & typography system" },
      { src: "/images/works/xc-global/page-05.jpg", caption: "Digital & corporate asset applications" },
      { src: "/images/works/xc-global/page-06.jpg", caption: "Executive presentation & social kit applications" },
    ],
    challenge:
      "XC Global needed a professional brand identity that would elevate perception, increase visibility, and support its positioning as a growth partner for ambitious tech and e-commerce brands across Africa.",
    solution:
      "We delivered a complete brand guidelines system focused on clarity, ambition, and modern professionalism — covering logo, colour, typography, visual elements, and corporate applications.",
    deliverables: [
      "Full brand guidelines document",
      "Logo system",
      "Colour palette and usage rules",
      "Typography system",
      "Corporate assets and applications",
    ],
    outcomeTitle: "Results",
    outcomePoints: [
      "Daily profile visits increased from 1–2 to over 10",
      "Significant growth in followers and brand visibility",
      "Stronger professional perception among target clients",
    ],
  },
  {
    slug: "altisure",
    title: "Altisure Insurance Brokers",
    discipline: "Brand Guidelines",
    industry: "Insurance / Fintech",
    heroSubtitle: "Altisure Insurance Brokers — Brand Guidelines & Identity | Insurance / Fintech · October 2026",
    shortDescription:
      "Trustworthy modern identity that positions Altisure as a technology-enabled insurance partner.",
    resultHighlight: "Stronger professional brand perception",
    tags: ["Brand Guidelines", "Logo System", "Fintech"],
    coverImage: "/images/works/altisure/page-01.jpg",
    gallery: [
      { src: "/images/works/altisure/page-02.jpg", caption: "Brand guidelines introduction & trust framework" },
      { src: "/images/works/altisure/page-03.jpg", caption: "Logo on light and dark backgrounds" },
      { src: "/images/works/altisure/page-04.jpg", caption: "Colour palette & modern typography" },
      { src: "/images/works/altisure/page-05.jpg", caption: "Digital product & trust-focused visual applications" },
      { src: "/images/works/altisure/page-06.jpg", caption: "Corporate stationery & digital touchpoints" },
    ],
    challenge:
      "Altisure required a trustworthy, modern identity that would make advanced insurance technology feel simple, reliable, and customer-centric — especially important in the Nigerian market.",
    solution:
      "We developed a complete brand guidelines system that balances professionalism with approachability, supporting Altisure’s goal of becoming a leading digital insurance brokerage platform.",
    deliverables: [
      "Full brand guidelines",
      "Logo system and variations",
      "Colour palette",
      "Typography",
      "Visual language and applications",
    ],
    outcomeTitle: "Outcome",
    outcomePoints: [
      "A clean, trustworthy identity that strengthens brand perception and positions Altisure as a modern, technology-enabled insurance partner.",
    ],
    note: "Project referred by XC Global",
  },
  {
    slug: "xc-global-web",
    title: "XC Global",
    discipline: "Website Development",
    industry: "Marketing & Talent Solutions",
    heroSubtitle: "XC Global — Website Development | Marketing Agency & Talent Firm · xcglobalhq.com",
    shortDescription:
      "Modern, high-conversion website that positions XC Global as a premium growth and talent partner for ambitious African brands.",
    tags: ["Website Design", "Web Development", "B2B"],
    coverImage: "/images/works/xc-global-web/shot-01.jpg",
    liveUrl: "https://xcglobalhq.com",
    gallery: [
      { src: "/images/works/xc-global-web/shot-01.jpg", caption: "Hero section with main headline and dual-audience messaging" },
      { src: "/images/works/xc-global-web/shot-02.jpg", caption: "“Trusted by High-Growth Brands” logo strip & positioning" },
      { src: "/images/works/xc-global-web/shot-03.jpg", caption: "Services overview section (Marketing & Growth, Branding, Talent, Training)" },
      { src: "/images/works/xc-global-web/shot-04.jpg", caption: "GrowthOS / TalentOS dual platform section" },
      { src: "/images/works/xc-global-web/shot-05.jpg", caption: "Key metrics section (₦180B+ Revenue Influenced, Top 3% Talent)" },
      { src: "/images/works/xc-global-web/shot-06.jpg", caption: "Footer with clear contact and service links" },
    ],
    challenge:
      "XC Global needed a professional digital presence that matched its ambitious positioning as a growth ecosystem connecting brands with elite marketing talent. The site had to communicate credibility, showcase services clearly, and convert both businesses and talent.",
    solution:
      "We designed and developed a modern, conversion-focused website with clear service architecture (Marketing & Growth, Branding, Talent Solutions, Training), strong social proof, and distinct pathways for businesses and talent.",
    deliverables: [
      "Clean, institutional visual language that feels premium and trustworthy",
      "Clear dual-audience structure (GrowthOS for businesses / TalentOS for talent)",
      "Strong metrics and social proof hierarchy",
      "Mobile-first, fast-loading experience",
      "Strategic CTAs throughout the journey",
    ],
    outcomeTitle: "Outcome",
    outcomePoints: [
      "A polished digital headquarters that elevates brand perception, supports lead generation, and clearly communicates XC Global’s unique value in the African growth and talent space.",
    ],
  },
  {
    slug: "emax-electronics",
    title: "Emax Electronics",
    discipline: "Website Development",
    industry: "Clean Energy & E-Mobility",
    heroSubtitle: "Emax Electronics — Website Development | Clean Energy & E-Mobility · emax.com.ng",
    shortDescription:
      "Product-focused e-commerce website that builds trust through technical transparency, Lagos-specific engineering proof, and clear purchasing paths.",
    tags: ["Website Design", "E-commerce", "Clean Tech"],
    coverImage: "/images/works/emax-electronics/shot-01.jpg",
    liveUrl: "https://emax.com.ng",
    gallery: [
      { src: "/images/works/emax-electronics/shot-01.jpg", caption: "Hero section (“Ride Smarter, Move Smarter”) with product focus" },
      { src: "/images/works/emax-electronics/shot-02.jpg", caption: "“Nigerian Open Market vs Emax Verified Protocol” comparison section" },
      { src: "/images/works/emax-electronics/shot-03.jpg", caption: "Core Component Categories grid" },
      { src: "/images/works/emax-electronics/shot-04.jpg", caption: "Featured In-Stock products section" },
      { src: "/images/works/emax-electronics/shot-05.jpg", caption: "Interactive tools (Lithium Pack Builder + Fuel Savings Estimator)" },
      { src: "/images/works/emax-electronics/shot-06.jpg", caption: "Strong WhatsApp CTA section at the bottom" },
    ],
    challenge:
      "Emax needed a website that could educate Nigerian buyers about genuine Grade-A lithium cells and e-mobility products while building trust against the widespread problem of counterfeit and low-quality open-market cells.",
    solution:
      "We created a technically transparent, product-driven website that leads with engineering proof, clear comparisons, interactive tools, and direct WhatsApp conversion paths tailored to the Lagos market.",
    deliverables: [
      "Strong emphasis on verification protocols and technical differentiators",
      "Side-by-side comparison of open-market vs Emax standards",
      "Interactive lithium pack builder and fuel-savings calculator",
      "Clear product catalogue with real-time stock signalling",
      "Direct WhatsApp technician desk integration",
    ],
    outcomeTitle: "Outcome",
    outcomePoints: [
      "A high-trust e-commerce experience that educates, differentiates, and converts technical buyers while reinforcing Emax’s positioning as a serious Lagos-based engineering supplier.",
    ],
  },
  {
    slug: "minister-ogbu-otola",
    title: "Minister Ogbu Otola",
    discipline: "Website Development",
    industry: "Ministry & Publishing",
    heroSubtitle: "Minister Ogbu Otola — Website Development | Sound Scriptural Teaching & Publishing",
    shortDescription:
      "Clean, authoritative website that elevates a minister’s teaching ministry, books, and doctrinal resources with clarity and reverence.",
    tags: ["Website Design", "Personal Brand", "Ministry"],
    coverImage: "/images/works/minister-ogbu-otola/shot-01.jpg",
    liveUrl: "https://minister-ogbu-otola.vercel.app",
    gallery: [
      { src: "/images/works/minister-ogbu-otola/shot-01.jpg", caption: "Hero section with main teaching statement and endorsements" },
      { src: "/images/works/minister-ogbu-otola/shot-02.jpg", caption: "Four Scriptural Pillars section" },
      { src: "/images/works/minister-ogbu-otola/shot-03.jpg", caption: "Featured Book section (“The Bible and Alcohol”)" },
      { src: "/images/works/minister-ogbu-otola/shot-04.jpg", caption: "Recent Expositions / Teaching archive cards" },
      { src: "/images/works/minister-ogbu-otola/shot-05.jpg", caption: "Clean inquiry / contact section" },
      { src: "/images/works/minister-ogbu-otola/shot-06.jpg", caption: "Overall calm, readable content layout" },
    ],
    challenge:
      "Minister Otola needed a dignified digital platform that would present his doctrinal books, teaching materials, and ministry with clarity, reverence, and easy access for believers and seekers across Nigeria.",
    solution:
      "We designed a clean, content-focused website that prioritises readability, hierarchical organisation of teachings, and clear pathways to books and scriptural inquiries.",
    deliverables: [
      "Calm, authoritative visual language suitable for ministry",
      "Clear content hierarchy for books, treatises, and study resources",
      "Featured publication highlighting with endorsements",
      "Simple inquiry and book order flows",
      "Mobile-optimised reading experience",
    ],
    outcomeTitle: "Outcome",
    outcomePoints: [
      "A respectful and effective digital home that elevates the minister’s body of work and makes sound teaching easily accessible.",
    ],
  },
  {
    slug: "treetop-consulting",
    title: "Treetop Consulting",
    discipline: "UI/UX Design",
    industry: "HR & Recruitment",
    heroSubtitle: "Treetop Consulting — UI/UX Design | HR & Recruitment Platform · consulttreetop.com",
    shortDescription:
      "User-centred interface design for a recruitment platform that makes job seeking and hiring simple, trustworthy, and mobile-friendly.",
    tags: ["UI/UX Design", "Product Design", "Recruitment"],
    coverImage: "/images/works/treetop-consulting/shot-01.jpg",
    liveUrl: "https://consulttreetop.com",
    gallery: [
      { src: "/images/works/treetop-consulting/shot-01.jpg", caption: "Homepage hero with dual messaging (job seekers + employers)" },
      { src: "/images/works/treetop-consulting/shot-02.jpg", caption: "Navigation and overall clean header" },
      { src: "/images/works/treetop-consulting/shot-03.jpg", caption: "Job listing / search experience" },
      { src: "/images/works/treetop-consulting/shot-04.jpg", caption: "“Get Started” and key conversion buttons" },
      { src: "/images/works/treetop-consulting/shot-05.jpg", caption: "Responsive job browsing & application experience" },
      { src: "/images/works/treetop-consulting/shot-06.jpg", caption: "Overall visual system (teal/green colour, typography, and spacing)" },
    ],
    challenge:
      "Treetop Consulting needed a recruitment platform experience that felt modern, trustworthy, and simple for both job seekers and employers — reducing friction in discovery, application, and hiring workflows.",
    solution:
      "We focused on the user interface and experience design: creating a clean, professional visual system and intuitive information architecture that makes the platform easy to navigate on both desktop and mobile.",
    deliverables: [
      "Clear dual-audience entry (job seekers vs employers)",
      "Strong visual hierarchy and generous use of white space",
      "Consistent teal-and-green professional colour system",
      "Mobile-first layouts for on-the-go job browsing and applications",
      "Simplified forms, trust-building elements, and clear CTAs",
    ],
    outcomeTitle: "Outcome",
    outcomePoints: [
      "A user-centred interface that improves clarity, reduces cognitive load, and supports Treetop’s positioning as a modern, technology-enabled recruitment partner.",
    ],
  },
];

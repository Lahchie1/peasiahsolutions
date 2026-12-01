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
    image: "/images/scenes/scene-03-corporate.jpg",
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
    image: "/images/scenes/scene-01-intro.jpg",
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
    image: "/images/scenes/scene-05-platforms.jpg",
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
];

export const POWER_PRODUCTS: PowerProduct[] = [
  {
    id: "solar-generators",
    categoryNumber: "01",
    categoryLabel: "INTEGRATED MICRO-PLANTS",
    title: "Solar Generators (Modular)",
    tagline: "Self-contained hybrid clean generation units",
    description:
      "Houses internal high-amperage MPPT solar charger controllers, clean power stages, and industrial dual AC outputs. Engineered for silent executive backup.",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Modular solar generator system with MPPT controller and digital monitoring display",
    specs: [
      { label: "Core Capacities", value: "3kVA / 5kVA / 10kVA" },
      { label: "Solar Input", value: "150V – 500V MPPT" },
      { label: "Output Quality", value: "Clean Regulated (<3% THD)" },
      { label: "Delivery", value: "Delivered Anywhere in Nigeria" },
    ],
  },
  {
    id: "battery-builds",
    categoryNumber: "02",
    categoryLabel: "CELL FABRICATION",
    title: "Custom Battery Builds (LiFePO4)",
    tagline: "High-capacity Grade-A Lithium Iron Phosphate packs",
    description:
      "Custom-built Grade-A Prismatic cell banks. Fully integrated Daly/JK Smart BMS with Bluetooth telemetry, active cell equalization, and laser-welded busbars.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Custom assembled LiFePO4 Lithium battery bank with smart BMS and heavy-duty chassis",
    highlightBadge: "HIGH DEMAND HARDWARE",
    specs: [
      { label: "Chemistry", value: "Grade-A LiFePO4 Prismatic" },
      { label: "Standard Rack", value: "48V 100Ah / 200Ah / 300Ah" },
      { label: "Duty Lifespan", value: "6,000+ Cycles @ 80% DoD" },
      { label: "Delivery", value: "Delivered Anywhere in Nigeria" },
    ],
  },
  {
    id: "e-bikes",
    categoryNumber: "03",
    categoryLabel: "CLEAN COMMUTE",
    title: "Electric Commute Bikes (E-Bikes)",
    tagline: "Zero-fuel urban electric transport",
    description:
      "Commercial-spec urban mobility frames designed for dispatch riders and professional commuters navigating busy city corridors. Built for Nigerian road durability.",
    image:
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Commercial rugged electric commuter bicycle with integrated battery pack and heavy frame",
    specs: [
      { label: "Motor Output", value: "48V 750W Brushless Hub" },
      { label: "Per Charge Range", value: "65km – 85km Throttle/PAS" },
      { label: "Frame Class", value: "IP65 Weatherproof + Heavy Shocks" },
      { label: "Delivery", value: "Delivered Anywhere in Nigeria" },
    ],
  },
  {
    id: "fans-ups",
    categoryNumber: "04",
    categoryLabel: "MISSION CRITICAL",
    title: "Rechargeable Fans & Continuous UPS",
    tagline: "High-CFM ventilation and zero-transfer server protection",
    description:
      "High-CFM brushless industrial ventilation paired with 0ms transfer double-conversion UPS nodes to guarantee server, POS, clinic lab, and workstation persistence.",
    image:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Online server rack UPS system and industrial brushless DC rechargeable pedestal fan",
    specs: [
      { label: "UPS Transfer", value: "True Online 0ms Transfer" },
      { label: "Fan Motor", value: "Brushless DC (BLDC) High-CFM" },
      { label: "Runtime", value: "12 – 24 Hours on DC Pack" },
      { label: "Delivery", value: "Delivered Anywhere in Nigeria" },
    ],
  },
  {
    id: "power-banks",
    categoryNumber: "05",
    categoryLabel: "FIELD REPOSITORIES",
    title: "Mobile Power Banks (Field-Ready)",
    tagline: "High-wattage laptop & multi-device power reserves",
    description:
      "Ruggedized high-capacity power repositories capable of sustaining engineering laptops, field drones, satellite modems, and operational teams during grid downtime.",
    image:
      "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Heavy-duty aluminum laptop power bank with 100W USB-C PD output and digital display",
    specs: [
      { label: "Capacity Range", value: "40,000mAh – 60,000mAh" },
      { label: "PD Delivery", value: "100W Bi-directional USB-C" },
      { label: "Chassis", value: "Aluminum Shock Armour" },
      { label: "Delivery", value: "Delivered Anywhere in Nigeria" },
    ],
  },
  {
    id: "conversion-kits",
    categoryNumber: "06",
    categoryLabel: "RETROFIT PLATFORM",
    title: "Bicycle-to-E-Bike Conversion Kits",
    tagline: "Motorized electric conversion for existing bicycle fleets",
    description:
      "Turn standard commercial courier delivery bicycles into motorized electric vehicles. Complete kit ships factory-laced on high-gauge rims with waterproof quick-disconnect wiring.",
    image:
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Electric bicycle conversion kit with laced motor wheel, battery cradle, and throttle",
    specs: [
      { label: "Hub Class", value: "36V/48V 500W–1000W Motor" },
      { label: "Rim Sizes", value: "26\" / 27.5\" / 29\" Double-wall" },
      { label: "Assistance", value: "Dual Mode Throttle + Pedal Assist" },
      { label: "Fleet Savings", value: "Up to 70% cheaper than new EV" },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "apex-synergy",
    title: "Apex Synergy Advisory",
    clientSubtitle: "Executive Corporate Advisory & M&A Consultancy",
    location: "Victoria Island, Lagos",
    packageUsed: "Visibility Growth Package",
    category: "visibility",
    engagementRef: "PS-2024-VI-08",
    turnaroundOrDuration: "14 Calendar Days",
    heroImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    heroImageAlt:
      "Apex Synergy Advisory corporate modern boardroom in Victoria Island Lagos",
    platformHighlight:
      "Zero-friction mobile triage engine deployed for C-suite Nigerian dealmakers.",
    keyMetricHighlight: { value: "+240%", label: "Inbound Qualified RFQs Lift" },
    challenge: {
      headline: "The Credibility Bottleneck",
      details:
        "Apex was operating on an unmaintained legacy corporate template with broken mobile viewports. High-net-worth institutional acquisition partners faced broken WhatsApp inquiry routing, resulting in estimated ₦45M+ in lost pipeline opportunities each quarter.",
      systemicIssue: "Systemic Issue: Fragmented contact gateways and unprofessional mobile appearance.",
    },
    scopeDelivered: {
      headline: "Full Architecture & Lead Overhaul",
      items: [
        "Executive visual identity refactor with crisp modern typography and brand color tokens.",
        "Bespoke high-speed mobile platform with instant 0.8s load times on Nigerian cellular data.",
        "Automated WhatsApp business triage funnel routing direct to the Managing Partner.",
        "Google Analytics 4 and Meta Pixel Nigerian deal attribution setup.",
      ],
      statusBadge: "100% SPEC IMPLEMENTED",
    },
    outcomeAndEvidence: {
      metricValue: "+240% Lift",
      headline: "Dramatic Corporate Conversion Acceleration",
      details:
        "Institutional corporate RFQs surged 240% within 60 days of site launch. Managing partner inquiry triage turnaround dropped from 3 business days to less than 45 minutes via WhatsApp priority routing.",
      proofSummary: "Status: Completed, retained, and tracked with ₦0 ad budget wasted.",
    },
    isIllustrative: true,
  },
  {
    id: "medpulse-logistics",
    title: "MedPulse Diagnostic Logistics",
    clientSubtitle: "Cold-Chain Medical Courier & Specimen Transport",
    location: "Central Business District, Abuja, FCT",
    packageUsed: "Visibility Core Package",
    category: "visibility",
    engagementRef: "PS-2024-FCT-11",
    turnaroundOrDuration: "10 Business Days",
    heroImage:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    heroImageAlt: "MedPulse medical logistics cold-chain fleet in Abuja FCT",
    platformHighlight:
      "One-touch regulatory audit hub displaying active cold-chain compliance certificates.",
    keyMetricHighlight: { value: "100%", label: "Hospital Board Tender Approval" },
    challenge: {
      headline: "Authority Void in Public Tender Rooms",
      details:
        "MedPulse operated via paper profiles and fragmented email pitches. Tertiary hospital review boards in Abuja consistently dismissed their logistics bids in favor of entrenched competitors due to the lack of an authoritative digital footprint.",
      systemicIssue: "Barrier: Zero verified digital procurement proof.",
    },
    scopeDelivered: {
      headline: "Targeted Visibility System",
      items: [
        "Rapid 10-day brand repositioning focused on medical-grade precision and reliability.",
        "Authoritative single-page digital credential hub with verified SLAs and compliance certs.",
        "Locked B2B rate cards with clear cold-chain refrigeration specifications.",
        "Verified WhatsApp Business API integration for rapid lab dispatch requests.",
      ],
      statusBadge: "DELIVERED ON-SCHEDULE (DAY 10)",
    },
    outcomeAndEvidence: {
      metricValue: "4 Retainers Closed",
      headline: "Immediate Commercial Breakthrough",
      details:
        "MedPulse secured 4 tier-1 hospital and laboratory retainers within 30 days of URL activation. Procurement verification cleared in 100% of tenders, completely bypassing standard 6-week manual vetting delays.",
      proofSummary: "Verified Outcome: ₦14.2M in annual contract value created.",
    },
    isIllustrative: true,
  },
  {
    id: "horizon-cold-storage",
    title: "Horizon Agri-Cold Storage",
    clientSubtitle: "Post-Harvest Preservation & Industrial Cold Chain",
    location: "Sagamu Industrial Corridor, Ogun State",
    packageUsed: "Power Hardware Supply & Insured Freight",
    category: "power",
    engagementRef: "PS-PWR-OG-03",
    turnaroundOrDuration: "72-Hour Bench Stress Test + Freight",
    heroImage:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    heroImageAlt:
      "Horizon Agri-Cold industrial LiFePO4 battery setup and heavy inverters in Ogun State",
    platformHighlight:
      "4x 48V 200Ah battery enclosures undergoing 72-hour full load-cycle discharge validation.",
    keyMetricHighlight: { value: "102.4%", label: "Bench Capacity Yield Verified" },
    challenge: {
      headline: "National Grid Collapse Spoilage Risk",
      details:
        "Recurring national grid collapses threatened ₦30M+ of perishable agricultural inventory weekly. Local installation vendors sold substandard used lithium cells with misleading cycle guarantees.",
      systemicIssue: "Danger: Unreliable suppliers and lack of verified cell benchmarking.",
    },
    scopeDelivered: {
      headline: "Certified Hardware Supply & Laboratory Bench Check",
      items: [
        "Sourced 4 units of custom 48V 200Ah Grade-A LiFePO4 prismatic cell battery banks (38.4 kWh total).",
        "Conducted 72-hour continuous bench-testing in Lagos facility with Daly Smart BMS telemetry logging.",
        "Insured heavy wooden crating and transit freight delivery directly to the Sagamu warehouse gate.",
        "Strict boundary upheld: Client's registered electrical engineer carried out final internal site wiring.",
      ],
      statusBadge: "FACTORY CRATED & DISPATCHED",
    },
    outcomeAndEvidence: {
      metricValue: "0 Hours Downtime",
      headline: "Zero Spoilage Losses Across 9 Months",
      details:
        "The client facility maintained uninterrupted cold-chain refrigeration during multiple nationwide grid collapse incidents. Verified cell degradation is under 0.8% after 9 months of daily cycling.",
      proofSummary: "Freight Insured: 100% arrival integrity; zero on-site service disputes.",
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
    title: "Engineering & Bench QA Check",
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

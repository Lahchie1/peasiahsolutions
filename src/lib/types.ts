export interface VisibilityPackage {
  id: string;
  name: string;
  tagline: string;
  description: string;
  priceFormatted: string;
  priceSubtext: string;
  turnaround: string;
  isPopular?: boolean;
  inclusions: string[];
  deliverables: { title: string; desc: string }[];
  exclusions: string[];
  whatsappMessage: string;
}

export interface PowerProduct {
  id: string;
  section: "systems" | "battery-packs";
  categoryNumber: string;
  categoryLabel: string;
  badge: string;
  badgeVariant: "primary" | "amber";
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  specs: { label: string; value: string }[];
  highlightBadge?: string;
  spanColumns?: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  clientSubtitle: string;
  location: string;
  packageUsed: string;
  category: "visibility" | "power";
  engagementRef: string;
  turnaroundOrDuration: string;
  heroImage: string;
  heroImageAlt: string;
  platformHighlight: string;
  keyMetricHighlight: { value: string; label: string };
  challenge: {
    headline: string;
    details: string;
    systemicIssue: string;
  };
  scopeDelivered: {
    headline: string;
    items: string[];
    statusBadge: string;
  };
  outcomeAndEvidence: {
    metricValue: string;
    headline: string;
    details: string;
    proofSummary: string;
  };
  isIllustrative: boolean;
}

export interface VisibilityEnquiryData {
  fullName: string;
  businessName: string;
  contactPhone: string;
  email: string;
  needType: string;
  budgetBand: string;
  goalNote: string;
  utmSource?: string;
}

export interface PowerEnquiryData {
  fullName: string;
  contactPhone: string;
  email: string;
  locationState: string;
  productCategory: string;
  intendedUse: string;
  quantityOrCapacity: string;
  additionalNotes: string;
  utmSource?: string;
}

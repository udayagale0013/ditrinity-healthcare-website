export const trustStripItems = [
  { label: "Healthcare SaaS", detail: "Software as a Service delivery" },
  { label: "Web-based Platform", detail: "Accessible from the browser" },
  { label: "Cloud Ready", detail: "Designed for cloud hosting" },
  { label: "Integrated Workflows", detail: "Third-party integration ready" },
  { label: "Process Automation", detail: "Operational automation focus" },
] as const;

export type PlatformCapabilityGroup = {
  id: string;
  title: string;
  icon: "Layers3" | "Settings2" | "MessageSquare" | "ShieldCheck" | "ChartNoAxesCombined";
  items: string[];
};

/** Shared service platform capabilities — PDF pages 7–9 */
export const platformCapabilityGroups: PlatformCapabilityGroup[] = [
  {
    id: "platform-management",
    title: "Platform Management",
    icon: "Layers3",
    items: [
      "User accounts",
      "Permissions",
      "Feature management",
      "Package management",
      "Client management",
      "Subscription management",
    ],
  },
  {
    id: "operations",
    title: "Operations",
    icon: "Settings2",
    items: [
      "Registration",
      "Billing",
      "Payment",
      "Centre/lab instance management",
      "Healthcare stream management",
    ],
  },
  {
    id: "communication",
    title: "Communication",
    icon: "MessageSquare",
    items: ["SMS", "Email", "Notifications", "Patient communication"],
  },
  {
    id: "security",
    title: "Security & Governance",
    icon: "ShieldCheck",
    items: ["Secure access", "IP whitelisting", "Activity audit logs"],
  },
  {
    id: "analytics",
    title: "Analytics",
    icon: "ChartNoAxesCombined",
    items: ["Dashboards", "MIS reporting", "Business analytics"],
  },
];

export const architectureStreams = [
  "Pathology",
  "Radiology",
  "Oncology",
  "Cardiology",
] as const;

export const integrationCategories = [
  { label: "Cloud", description: "Cloud-hosted delivery for healthcare applications" },
  { label: "Platform", description: "Shared service platform across healthcare streams" },
  { label: "APIs", description: "REST APIs for third-party and partner systems" },
  { label: "Healthcare Systems", description: "Connect with broader healthcare ecosystems" },
  { label: "Diagnostic Equipment", description: "Machine integration for laboratory workflows" },
  { label: "Communication", description: "SMS, email and WhatsApp notifications" },
  { label: "Payments", description: "Online payment facility for healthcare operations" },
] as const;

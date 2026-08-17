/**
 * Role capabilities from Pathology mobile app (PDF pages 13–14).
 * Presented as a cross-stream product story — features vary by healthcare stream.
 */
export const userRoles = [
  {
    id: "patients",
    title: "Patients",
    icon: "UserRound" as const,
    items: [
      "Appointments",
      "Tracking",
      "Home visits",
      "Bills & payments",
      "Test reports",
      "Health packages",
      "Profile",
      "Medical history",
    ],
  },
  {
    id: "doctors",
    title: "Doctors",
    icon: "Stethoscope" as const,
    items: [
      "Appointments",
      "Report review",
      "Report approval",
      "Patient records",
      "Clinical workflow",
    ],
  },
  {
    id: "phlebotomists",
    title: "Phlebotomists",
    icon: "Syringe" as const,
    items: [
      "Collection requests",
      "Visit updates",
      "Sample stage tracking",
      "Patient location",
    ],
  },
  {
    id: "administrators",
    title: "Administrators",
    icon: "ChartNoAxesCombined" as const,
    items: [
      "Financial dashboards",
      "Billing",
      "Patient history",
      "TAT monitoring",
      "Notifications",
    ],
  },
] as const;

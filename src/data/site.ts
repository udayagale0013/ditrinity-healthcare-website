export const navLinks = [
  { label: "Solutions", href: "#solutions" },
  { label: "Capabilities", href: "#platform" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const footerLinks = [
  { label: "Solutions", href: "/#solutions" },
  { label: "Platform", href: "/#platform" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

export const siteMeta = {
  title: "diTrinity Healthcare | Digital Healthcare Solutions",
  description:
    "diTrinity Healthcare provides digital healthcare technology solutions for pathology, radiology, oncology and cardiology workflows.",
  ogTitle: "diTrinity Healthcare | Digital Healthcare Solutions",
  ogDescription:
    "Digital healthcare technology solutions designed to connect clinical workflows across diagnostic and specialty care.",
} as const;

/** Set NEXT_PUBLIC_SITE_URL when a custom domain is known. */
export function getSiteUrl(): string | undefined {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return url || undefined;
}

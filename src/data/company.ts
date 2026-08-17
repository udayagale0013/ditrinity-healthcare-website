export const company = {
  name: "diTrinity Healthcare",
  legalName: "DITRINITY HEALTHCARE PRIVATE LIMITED",
  formerName: "iCareTrinity Software Pvt Ltd",
  address: {
    city: "Moshi, Pune",
    postalCode: "412105",
    state: "Maharashtra",
    country: "India",
  },
  email: "",
  phone: "",
} as const;

export function formatAddressLines(): string[] {
  const { city, postalCode, state, country } = company.address;
  return [`${city} – ${postalCode}`, `${state}, ${country}`];
}

export function hasEmail(): boolean {
  return company.email.trim().length > 0;
}

export function hasPhone(): boolean {
  return company.phone.trim().length > 0;
}

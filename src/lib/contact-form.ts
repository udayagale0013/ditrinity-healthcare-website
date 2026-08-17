export type ContactPayload = {
  name: string;
  organization: string;
  email: string;
  phone: string;
  healthcareArea: string;
  message: string;
};

export type ContactSubmitResult =
  | { mode: "submitted" }
  | { mode: "captured" };

/**
 * Configurable contact submission.
 * When NEXT_PUBLIC_CONTACT_FORM_ENDPOINT is set (Formspree, Web3Forms, etc.),
 * posts the payload to that endpoint. Otherwise returns a local capture success
 * without pretending an email was sent.
 */
export async function submitContactForm(
  payload: ContactPayload,
): Promise<ContactSubmitResult> {
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim();

  if (endpoint) {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...payload,
        _subject: `diTrinity Healthcare enquiry — ${payload.healthcareArea}`,
      }),
    });

    if (!res.ok) {
      throw new Error("Submission failed");
    }

    return { mode: "submitted" };
  }

  return { mode: "captured" };
}

export function validateContactForm(payload: ContactPayload): string | null {
  if (!payload.name.trim()) return "Please enter your name.";
  if (!payload.organization.trim()) return "Please enter your organization.";
  if (!payload.email.trim()) return "Please enter your work email.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim())) {
    return "Please enter a valid work email address.";
  }
  if (!payload.healthcareArea.trim()) {
    return "Please select a healthcare area.";
  }
  if (payload.message.trim().length < 10) {
    return "Please enter a message (at least 10 characters).";
  }
  return null;
}

export const healthcareAreaOptions = [
  "Pathology",
  "Radiology",
  "Oncology",
  "Cardiology",
  "Healthcare Platform",
  "Other",
] as const;

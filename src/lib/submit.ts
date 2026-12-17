import { site } from "../config";

/**
 * Sends a lead.
 * By default every submission is emailed to `site.leadEmail` through FormSubmit (https://formsubmit.co),
 * no backend needed. The very first submission triggers an activation email to that address:
 * click the link in it once, and from then on every lead arrives in the inbox.
 *
 * Set VITE_FORM_ENDPOINT to send leads somewhere else instead (Formspree, Google Apps Script, your own API).
 */
const LABELS: Record<string, string> = {
  name: "Name",
  whatsapp: "WhatsApp",
  city: "City",
  qualification: "Last qualification",
  programLevel: "Program level",
  intake: "Preferred intake",
  university: "University",
  message: "Message",
  consentWhatsApp: "Agreed to WhatsApp contact",
  page: "Page",
  submittedAt: "Submitted at",
};

export async function submitLead(payload: Record<string, string>) {
  const custom = import.meta.env.VITE_FORM_ENDPOINT;

  if (!custom) {
    // Readable labels and a clean table in the email.
    const body: Record<string, string> = {
      _subject: `New consultation request: ${payload.name || "website lead"}`,
      _template: "table",
      _captcha: "false",
    };
    for (const [k, v] of Object.entries(payload)) if (v) body[LABELS[k] ?? k] = v;

    const res = await fetch(`https://formsubmit.co/ajax/${site.leadEmail}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
    if (!res.ok || String(data.success) !== "true") {
      const msg = data.message || `Lead email failed (${res.status})`;
      if (/activat/i.test(msg)) {
        // One-time setup: FormSubmit rejects leads until the inbox owner clicks "Activate Form".
        console.error(`[Avenir Uni] Lead email is not active yet. Open ${site.leadEmail} and click "Activate Form" in the email from FormSubmit.`);
      }
      throw new Error(msg);
    }
    return;
  }

  const isAppsScript = custom.includes("script.google.com");
  const res = await fetch(custom, {
    method: "POST",
    headers: isAppsScript
      ? { "Content-Type": "text/plain;charset=utf-8" }
      : { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Form endpoint responded ${res.status}`);
}

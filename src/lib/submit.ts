import { site } from "../config";

/**
 * Sends a lead.
 * Default: POST to /api/lead.php (public/api/lead.php), which emails it to admin@aveniruni.com with the
 * hosting server's own mail. Runs on Hostinger; no outside service or activation needed.
 * Where PHP isn't available (Vercel preview, local dev) the endpoint 404s and the lead goes through
 * FormSubmit to `site.leadEmail` instead.
 *
 * Set VITE_FORM_ENDPOINT to send leads somewhere else entirely (Formspree, Google Apps Script, your own API).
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

const json = { "Content-Type": "application/json", Accept: "application/json" };

async function viaPhp(payload: Record<string, string>): Promise<boolean> {
  const res = await fetch("/api/lead.php", { method: "POST", headers: json, body: JSON.stringify(payload) });
  // No PHP on this host: the file is missing, or served as plain text instead of run.
  if (res.status === 404 || res.status === 405 || !res.headers.get("content-type")?.includes("json")) return false;
  const data = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
  if (!res.ok || !data.success) throw new Error(data.message || `Lead endpoint responded ${res.status}`);
  return true;
}

async function viaFormSubmit(payload: Record<string, string>) {
  const body: Record<string, string> = {
    _subject: `New consultation request: ${payload.name || "website lead"}`,
    _template: "table",
    _captcha: "false",
  };
  for (const [k, v] of Object.entries(payload)) if (v) body[LABELS[k] ?? k] = v;
  const res = await fetch(`https://formsubmit.co/ajax/${site.leadEmail}`, { method: "POST", headers: json, body: JSON.stringify(body) });
  const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
  if (!res.ok || String(data.success) !== "true") throw new Error(data.message || `Lead email failed (${res.status})`);
}

export async function submitLead(payload: Record<string, string>) {
  const custom = import.meta.env.VITE_FORM_ENDPOINT;
  if (!custom) {
    if (!(await viaPhp(payload))) await viaFormSubmit(payload);
    return;
  }

  const isAppsScript = custom.includes("script.google.com");
  const res = await fetch(custom, {
    method: "POST",
    headers: isAppsScript ? { "Content-Type": "text/plain;charset=utf-8" } : json,
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Form endpoint responded ${res.status}`);
}

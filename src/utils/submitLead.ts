import { SITE } from "../seo/site";

export type LeadForm = "contact" | "book-a-demo";

/**
 * Sends a contact or demo request to `SITE.leadEndpoint`.
 * Resolves only when the server accepts it, so callers show a confirmation
 * after a real success and an error/retry state otherwise.
 */
export async function submitLead(form: LeadForm, data: Record<string, string | boolean>): Promise<void> {
  const res = await fetch(SITE.leadEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      form,
      ...data,
      page: window.location.pathname,
      referrer: document.referrer,
      query: window.location.search,
    }),
  });
  if (!res.ok) throw new Error(`Submission failed (${res.status}).`);
}

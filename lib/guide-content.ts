import { z } from "zod";

export const guideSlug = z.string().min(3).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase words separated by hyphens");
const text = (min: number, max: number) => z.string().trim().min(min).max(max);
const entry = z.object({ title: text(3, 120), body: text(25, 1200) });
const source = z.object({ title: text(3, 120), url: z.string().url().max(500).refine(value => { try { const url = new URL(value); return url.protocol === "https:" && !url.username && !url.password; } catch { return false; } }, "Use a public HTTPS link") });
export const guideCategories = ["Network security", "Account security", "Device security", "Privacy", "Wi-Fi & Internet", "Computers & Devices", "Printers", "Smart TV & Streaming"] as const;
export const guideSchema = z.object({
  slug: guideSlug, title: text(12, 100), seoTitle: text(12, 65), description: text(70, 165),
  summary: text(70, 600), audience: z.enum(["Home", "Business", "Home and business"]),
  category: z.enum(guideCategories),
  steps: z.array(entry).min(3).max(8), faqs: z.array(entry).min(2).max(6),
  sources: z.array(source).min(1).max(5),
  diagram: z.array(text(3, 80)).length(3).optional(),
  referral: text(25, 400).optional(),
});
export type Guide = z.infer<typeof guideSchema>;

export function checkGuide(guide: Guide): string[] {
  const problems: string[] = [];
  const all = [...guide.steps, ...guide.faqs];
  const normalized = all.map(item => item.body.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  if (new Set(normalized).size !== normalized.length) problems.push("Steps and answers must be distinct.");
  const count = [guide.summary, ...all.map(item => item.body)].join(" ").trim().split(/\s+/).length;
  if (count < 180) problems.push("Add at least 180 words of genuinely useful guidance (editorial guardrail, not a Google ranking rule).");
  return problems;
}

export const starterGuide: Guide = {
  slug: "small-business-account-security-checklist",
  title: "Small business account security checklist",
  seoTitle: "Small Business Account Security Checklist",
  description: "Review staff account access, sign-in protection and software updates with a practical checklist for Australian small businesses.",
  summary: "A few routine checks can help a small business reduce its exposure to unauthorised account access. This checklist is a starting point for owners and authorised administrators. It does not scan your devices, diagnose a compromise or guarantee protection.",
  audience: "Business", category: "Account security",
  steps: [
    { title: "List business accounts and owners", body: "Make a list of the email, cloud storage, accounting and other services your team relies on. Record the responsible owner or administrator, not passwords or recovery codes. Identify shared accounts so you can plan a safer way to manage access." },
    { title: "Review sign-in protection", body: "Check which services offer multi-factor authentication or passkeys and enable supported options on accounts you administer. Use the vendor's official instructions. Make sure authorised administrators can recover access before changing sign-in settings." },
    { title: "Remove unnecessary access", body: "Review current staff and former employee permissions with an authorised administrator. Confirm who genuinely needs elevated privileges. Plan changes with the account owner so essential business processes and recovery access remain available." },
    { title: "Check update settings", body: "Check that supported operating systems, browsers and business applications are receiving security updates. Follow vendor guidance and schedule changes to avoid interrupting important work. Keep a record of systems that need maintenance." }
  ],
  faqs: [
    { title: "Does this checklist scan my computer?", body: "No. The checklist records the items you choose to review. It cannot detect malware, account compromise or other security conditions." },
    { title: "What if our company already has an IT provider?", body: "Ask your existing provider to review the checklist with you. They can explain which safeguards are already in place and what changes, if any, are appropriate for your business." }
  ],
  sources: [{ title: "Australian Cyber Security Centre: Small business cyber security handbook", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" }]
};

import "server-only";
import { prisma } from "@/lib/db";
import { guideSchema, starterGuide, type Guide } from "@/lib/guide-content";
import { topicGuides } from "@/lib/guide-seeds";
const DRAFT = "GUIDE_DRAFT_SAVED";
const PUBLISHED = "GUIDE_PUBLISHED";
const WITHDRAWN = "GUIDE_WITHDRAWN";
export type GuideSnapshot = { guide: Guide; version: string; updatedAt: Date };
const starters: GuideSnapshot[] = [starterGuide,...topicGuides].map(guide=>({guide:guideSchema.parse(guide),version:guide.slug===starterGuide.slug?"starter":"starter:"+guide.slug,updatedAt:new Date("2026-12-17T00:00:00Z")}));
type Row = { id: string; targetId: string | null; action: string; metadata: unknown; timestamp: Date };
function snapshot(row: Row | null | undefined): GuideSnapshot | null {
  if (!row || row.action === WITHDRAWN) return null;
  const result = guideSchema.safeParse(row.metadata);
  return result.success && result.data.slug === row.targetId ? { guide: result.data, version: row.id, updatedAt: row.timestamp } : null;
}
const sort = [{ timestamp: "desc" as const }, { id: "desc" as const }];
export async function publishedGuide(slug: string): Promise<GuideSnapshot | null> {
  const row = await prisma.adminAuditEvent.findFirst({ where: { targetId: slug, action: { in: [PUBLISHED, WITHDRAWN] } }, orderBy: sort });
  return row ? snapshot(row) : starters.find(item=>item.guide.slug===slug) ?? null;
}
export async function draftGuide(slug: string): Promise<GuideSnapshot | null> {
  const row = await prisma.adminAuditEvent.findFirst({ where: { targetId: slug, action: DRAFT }, orderBy: sort });
  return snapshot(row) ?? await publishedGuide(slug);
}
export async function allPublishedGuides(): Promise<GuideSnapshot[]> {
  const rows = await prisma.$queryRaw<Row[]>`SELECT DISTINCT ON (target_id) id, target_id AS "targetId", action, metadata, timestamp FROM admin_audit_events WHERE action IN ('GUIDE_PUBLISHED','GUIDE_WITHDRAWN') AND target_id IS NOT NULL ORDER BY target_id, timestamp DESC, id DESC`;
  const guides = rows.map(snapshot).filter((x): x is GuideSnapshot => x !== null);
  const overridden=new Set(rows.map(row=>row.targetId));
  guides.push(...starters.filter(item=>!overridden.has(item.guide.slug)));
  return guides.sort((a,b) => a.guide.title.localeCompare(b.guide.title));
}
export async function allDraftSlugs(): Promise<string[]> {
  const rows = await prisma.$queryRaw<{ slug: string }[]>`SELECT DISTINCT target_id AS slug FROM admin_audit_events WHERE action IN ('GUIDE_DRAFT_SAVED','GUIDE_PUBLISHED','GUIDE_WITHDRAWN') AND target_id IS NOT NULL ORDER BY target_id`;
  return [...new Set([...starters.map(item=>item.guide.slug), ...rows.map(row => row.slug)])];
}
export async function saveGuideDraft(guide: Guide) {
  return prisma.adminAuditEvent.create({ data: { action: DRAFT, targetId: guide.slug, actorRole: "ADMIN", metadata: guide } });
}
export async function publishGuideSnapshot(guide: Guide) {
  return prisma.adminAuditEvent.create({ data: { action: PUBLISHED, targetId: guide.slug, actorRole: "ADMIN", metadata: guide } });
}
export async function withdrawGuide(slug: string) {
  return prisma.adminAuditEvent.create({ data: { action: WITHDRAWN, targetId: slug, actorRole: "ADMIN" } });
}

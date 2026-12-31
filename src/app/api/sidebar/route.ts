import { db } from "@/lib/db";
import { ok, bad } from "@/lib/api";
import { withUser } from "@/lib/route";
import { parseBody } from "@/lib/api";

export const dynamic = "force-dynamic";

// Sidebar preferences are stored under a user-scoped key in the existing
// Settings table. The key is derived from the authenticated user, never input.
const keyFor = (userId: string) => `sidebar:${userId}`;

export const GET = withUser(async (_req, { userId }) => {
  const setting = await db.setting.findUnique({ where: { id: keyFor(userId) } });
  if (!setting) return ok({ sections: null });
  try {
    const sections = JSON.parse(setting.value);
    return ok({ sections: Array.isArray(sections) ? sections : null });
  } catch {
    return ok({ sections: null });
  }
});

export const PUT = withUser(async (req, { userId }) => {
  const body = await parseBody<{ sections?: unknown }>(req);
  if (!Array.isArray(body.sections) || body.sections.length > 24) return bad("Invalid sidebar sections.");

  const ids = new Set<string>();
  const sections: Array<{
    id: string;
    name: string;
    items: Array<{
      id: string;
      label: string;
      href: string;
      icon: string;
      key: string | null;
      color: string | null;
    }>;
  }> = [];
  for (const raw of body.sections) {
    if (!raw || typeof raw !== "object") return bad("Invalid sidebar section.");
    const section = raw as Record<string, unknown>;
    if (typeof section.id !== "string" || !section.id || section.id.length > 80 ||
        typeof section.name !== "string" || !section.name.trim() || section.name.length > 48 ||
        !Array.isArray(section.items) || section.items.length > 40) return bad("Each section needs a name and valid items.");
    if (ids.has(section.id)) return bad("Sidebar section IDs must be unique.");
    ids.add(section.id);
    const itemIds = new Set<string>();
    const items: Array<{
      id: string;
      label: string;
      href: string;
      icon: string;
      key: string | null;
      color: string | null;
    }> = [];
    for (const rawItem of section.items) {
      if (!rawItem || typeof rawItem !== "object") return bad("Invalid sidebar item.");
      const item = rawItem as Record<string, unknown>;
      if (typeof item.id !== "string" || !item.id || item.id.length > 80 ||
          typeof item.label !== "string" || !item.label.trim() || item.label.length > 64 ||
          typeof item.href !== "string" || !item.href || item.href.length > 500 ||
          !((item.href.startsWith("/") && !item.href.startsWith("//")) || /^https:\/\//i.test(item.href))) return bad("Sidebar items need a label and a valid internal or HTTPS link.");
      if (itemIds.has(item.id)) return bad("Sidebar item IDs must be unique within a section.");
      itemIds.add(item.id);
      items.push({
        id: item.id,
        label: item.label.trim(),
        href: item.href,
        icon: typeof item.icon === "string" ? item.icon.slice(0, 40) : "Circle",
        key: typeof item.key === "string" ? item.key.slice(0, 40) : null,
        color: typeof item.color === "string" && /^#[0-9a-f]{6}$/i.test(item.color) ? item.color : null,
      });
    }
    sections.push({ id: section.id, name: section.name.trim(), items });
  }

  await db.setting.upsert({
    where: { id: keyFor(userId) },
    create: { id: keyFor(userId), value: JSON.stringify(sections) },
    update: { value: JSON.stringify(sections) },
  });
  return ok({ sections });
});

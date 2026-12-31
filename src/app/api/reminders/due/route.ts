import { db } from "@/lib/db";
import { ok } from "@/lib/api";
import { withUser } from "@/lib/route";

export const dynamic = "force-dynamic";

export const POST = withUser(async (_req, { userId }) => {
  const now = new Date();
  const due = await db.reminder.findMany({
    where: { sent: false, remindAt: { lte: now }, item: { userId, status: "active" } },
    include: { item: { select: { title: true } } },
    orderBy: { remindAt: "asc" },
    take: 100,
  });

  // Conditional claims prevent multiple open tabs from triggering the same reminder.
  const claims = await Promise.all(due.map(async (reminder) => {
    const result = await db.reminder.updateMany({
      where: { id: reminder.id, sent: false, remindAt: { lte: now } },
      data: { sent: true },
    });
    return result.count ? {
      id: reminder.id,
      itemId: reminder.itemId,
      title: reminder.item.title,
      remindAt: reminder.remindAt.toISOString(),
    } : null;
  }));
  return ok({ alarms: claims.filter((alarm) => alarm !== null) });
});

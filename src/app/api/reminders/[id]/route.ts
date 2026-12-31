import { db } from "@/lib/db";
import { bad, notFound, ok, parseBody } from "@/lib/api";
import { withUser } from "@/lib/route";

export const dynamic = "force-dynamic";

export const PATCH = withUser(async (req, { userId, params }) => {
  const reminder = await db.reminder.findFirst({ where: { id: params.id, item: { userId } } });
  if (!reminder) return notFound();
  const body = await parseBody(req);

  if (body.action === "snooze") {
    const minutes = Number(body.minutes ?? 5);
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 60) return bad("Snooze must be between 1 and 60 minutes");
    const remindAt = new Date(Date.now() + minutes * 60_000);
    await db.$transaction([
      db.reminder.update({ where: { id: reminder.id }, data: { remindAt, sent: false } }),
      db.item.update({ where: { id: reminder.itemId }, data: { dueDate: remindAt, scheduledAt: remindAt } }),
    ]);
    return ok({ remindAt: remindAt.toISOString() });
  }

  return bad("Choose a valid alarm action");
});

export const DELETE = withUser(async (_req, { userId, params }) => {
  const reminder = await db.reminder.findFirst({
    where: { id: params.id, item: { userId } },
    select: { id: true, itemId: true },
  });
  if (!reminder) return notFound();
  await db.$transaction([
    db.reminder.delete({ where: { id: reminder.id } }),
    db.item.update({ where: { id: reminder.itemId }, data: { status: "archived" } }),
  ]);
  return ok({ deleted: true });
});

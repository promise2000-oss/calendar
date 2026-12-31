import { db } from "@/lib/db";
import { bad, ok, parseBody } from "@/lib/api";
import { withUser } from "@/lib/route";

export const dynamic = "force-dynamic";

function serialize(reminder: { id: string; itemId: string; remindAt: Date; item: { title: string } }) {
  return { id: reminder.id, itemId: reminder.itemId, title: reminder.item.title, remindAt: reminder.remindAt.toISOString() };
}

export const GET = withUser(async (_req, { userId }) => {
  const reminders = await db.reminder.findMany({
    where: { sent: false, item: { userId, status: "active" } },
    include: { item: { select: { title: true } } },
    orderBy: { remindAt: "asc" },
    take: 100,
  });
  return ok({ alarms: reminders.map(serialize) });
});

export const POST = withUser(async (req, { userId }) => {
  const body = await parseBody(req);
  const title = typeof body.title === "string" ? body.title.trim() : "";
  if (!title) return bad("Give this alarm a title");
  if (title.length > 500) return bad("Alarm titles must be 500 characters or fewer");
  if (typeof body.remindAt !== "string") return bad("Choose a date and time");
  const remindAt = new Date(body.remindAt);
  if (!Number.isFinite(remindAt.getTime())) return bad("Choose a valid date and time");
  if (remindAt.getTime() <= Date.now()) return bad("Choose a time in the future");

  const reminder = await db.$transaction(async (tx) => {
    const item = await tx.item.create({
      data: {
        userId, type: "task", title, status: "active",
        dueDate: remindAt, scheduledAt: remindAt,
        metadata: JSON.stringify({ alarm: true }),
      },
    });
    return tx.reminder.create({
      data: { itemId: item.id, remindAt, type: "alarm" },
      include: { item: { select: { title: true } } },
    });
  });
  return ok({ alarm: serialize(reminder) });
});

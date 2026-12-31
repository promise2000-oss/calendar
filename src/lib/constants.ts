// Life OS — shared constants

export type DomainKey =
  | "mind_soul"
  | "time_action"
  | "health"
  | "wealth"
  | "network"
  | "growth"
  | "creativity"
  | "admin";

export interface DomainMeta {
  key: DomainKey;
  name: string;
  short: string;
  description: string;
  icon: string; // lucide icon name
  color: string; // hex
  order: number;
}

// Colours and order are chosen together: neighbours stay distinguishable on the
// life wheel for colour-blind readers, on both the light and the dark surface.
export const DOMAINS: DomainMeta[] = [
  {
    key: "time_action",
    name: "Time & Action",
    short: "Action",
    description: "Tasks, habits, routines, deep work blocks, bucket lists.",
    icon: "Hourglass",
    color: "#A58B67",
    order: 0,
  },
  {
    key: "network",
    name: "Network",
    short: "Network",
    description: "Contacts, important dates, interaction logs, follow-ups, gifts, pets.",
    icon: "Users",
    color: "#87928E",
    order: 1,
  },
  {
    key: "admin",
    name: "Admin",
    short: "Admin",
    description: "Document vault, home maintenance, inventory, grocery lists, recipes.",
    icon: "Home",
    color: "#8B8B72",
    order: 2,
  },
  {
    key: "growth",
    name: "Growth",
    short: "Growth",
    description: "Reading list, courses, skill building, saved articles, takeaways.",
    icon: "BookOpen",
    color: "#858B83",
    order: 3,
  },
  {
    key: "wealth",
    name: "Wealth & Career",
    short: "Wealth",
    description: "Income, expenses, subscriptions, bills, savings goals, career.",
    icon: "TrendingUp",
    color: "#777C65",
    order: 4,
  },
  {
    key: "creativity",
    name: "Creativity & Joy",
    short: "Joy",
    description: "Idea vault, side projects, media log, hobbies, travel, events.",
    icon: "Palette",
    color: "#A18A8B",
    order: 5,
  },
  {
    key: "health",
    name: "Health & Body",
    short: "Health",
    description: "Sleep, fitness, nutrition, symptoms, medications, appointments.",
    icon: "HeartPulse",
    color: "#B77D64",
    order: 6,
  },
  {
    key: "mind_soul",
    name: "Mind & Soul",
    short: "Mind",
    description: "Core values, visions, fears, affirmations, therapy notes, meditation.",
    icon: "Compass",
    color: "#8B7D8A",
    order: 7,
  },
];

export const DOMAIN_MAP: Record<string, DomainMeta> = Object.fromEntries(
  DOMAINS.map((d) => [d.key, d]),
);

export type ItemType =
  | "task"
  | "note"
  | "journal"
  | "habit"
  | "event"
  | "finance"
  | "contact"
  | "idea"
  | "goal"
  | "document"
  | "bookmark"
  | "milestone"
  | "routine"
  | "symptom"
  | "medication"
  | "affirmation"
  | "vision";

export interface ItemTypeMeta {
  type: ItemType;
  name: string;
  plural: string;
  icon: string;
  color: string;
  hasDate?: boolean;
  completable?: boolean;
}

export const ITEM_TYPES: ItemTypeMeta[] = [
  { type: "task", name: "Task", plural: "Tasks", icon: "CheckSquare", color: "#A58B67", hasDate: true, completable: true },
  { type: "note", name: "Note", plural: "Notes", icon: "StickyNote", color: "#8B8B72" },
  { type: "journal", name: "Journal", plural: "Journal", icon: "BookHeart", color: "#8B7D8A", hasDate: true },
  { type: "habit", name: "Habit", plural: "Habits", icon: "Repeat", color: "#777C65" },
  { type: "event", name: "Event", plural: "Events", icon: "Calendar", color: "#87928E", hasDate: true },
  { type: "finance", name: "Finance", plural: "Money", icon: "Wallet", color: "#777C65", hasDate: true },
  { type: "contact", name: "Contact", plural: "Contacts", icon: "User", color: "#87928E" },
  { type: "idea", name: "Idea", plural: "Ideas", icon: "Lightbulb", color: "#A18A8B" },
  { type: "goal", name: "Goal", plural: "Goals", icon: "Target", color: "#B77D64", hasDate: true },
  { type: "document", name: "Document", plural: "Documents", icon: "FileText", color: "#8A8B82" },
  { type: "bookmark", name: "Bookmark", plural: "Books, films and links", icon: "Bookmark", color: "#858B83" },
  { type: "milestone", name: "Milestone", plural: "Milestones", icon: "Flag", color: "#A58B67", hasDate: true, completable: true },
  { type: "routine", name: "Routine", plural: "Routines", icon: "ListChecks", color: "#8B8B72" },
  { type: "symptom", name: "Symptom", plural: "Symptoms", icon: "Thermometer", color: "#B77D64", hasDate: true },
  { type: "medication", name: "Medication", plural: "Medication", icon: "Pill", color: "#B77D64", hasDate: true },
  { type: "affirmation", name: "Affirmation", plural: "Affirmations", icon: "Heart", color: "#8B7D8A" },
  { type: "vision", name: "Vision", plural: "Visions", icon: "Eye", color: "#8B7D8A" },
];

export const ITEM_TYPE_MAP: Record<string, ItemTypeMeta> = Object.fromEntries(
  ITEM_TYPES.map((t) => [t.type, t]),
);

export type ItemStatus = "inbox" | "active" | "done" | "archived" | "snoozed";

export const STATUS_META: Record<ItemStatus, { name: string; color: string }> = {
  inbox: { name: "Inbox", color: "#8A8B82" },
  active: { name: "Active", color: "#777C65" },
  done: { name: "Done", color: "#858B83" },
  archived: { name: "Archived", color: "#8A8B82" },
  snoozed: { name: "Snoozed", color: "#A58B67" },
};

export const PRIORITY_META = [
  { value: 0, name: "None", color: "#8A8B82" },
  { value: 1, name: "Low", color: "#858B83" },
  { value: 2, name: "Medium", color: "#8B8B72" },
  { value: 3, name: "High", color: "#A58B67" },
  { value: 4, name: "Urgent", color: "#B77D64" },
];

export const ENERGY_META = [
  { value: 0, name: "—", color: "#8A8B82" },
  { value: 1, name: "Low", color: "#858B83" },
  { value: 2, name: "Medium", color: "#8B8B72" },
  { value: 3, name: "High", color: "#B77D64" },
];

export const REVIEW_PROMPTS = {
  daily: {
    wins: "What went well today?",
    challenges: "What didn't go as planned?",
    learnings: "What did you learn?",
    gratitude: "What are you grateful for?",
    priorities: "What's your top focus for tomorrow?",
  },
  weekly: {
    wins: "What were this week's wins?",
    challenges: "What drained you or blocked progress?",
    learnings: "What did you learn about yourself?",
    gratitude: "Who or what are you grateful for this week?",
    priorities: "What 3 things matter most next week?",
  },
};

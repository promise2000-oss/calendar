import {
  Activity,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  MoreHorizontal,
  Plus,
  Repeat2,
  Search,
  Target,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Today", icon: LayoutDashboard, active: true },
  { label: "Inbox", icon: Inbox, active: false },
  { label: "Calendar", icon: CalendarDays, active: false },
  { label: "Projects", icon: FolderKanban, active: false },
  { label: "Habits", icon: Repeat2, active: false },
  { label: "Notes", icon: BookOpen, active: false },
];

const TASKS = [
  { title: "Prepare the project outline", meta: "Project work", complete: true },
  { title: "Review this week's priorities", meta: "Planning", complete: true },
  { title: "Read for thirty minutes", meta: "Personal", complete: false },
];

const WEEK = [
  { day: "M", height: "42%" },
  { day: "T", height: "68%" },
  { day: "W", height: "54%" },
  { day: "T", height: "82%" },
  { day: "F", height: "64%" },
  { day: "S", height: "34%" },
  { day: "S", height: "48%" },
];

export function WorkspacePreview() {
  return (
    <div role="img" aria-label="Illustrative DAYMARK workspace showing a task list, weekly rhythm and life areas" className="relative mx-auto w-full max-w-[760px]">
      <div aria-hidden="true" className="absolute inset-x-10 -bottom-4 h-8 rounded-full bg-[#40527B]/35 blur-xl" />
      <div className="relative overflow-hidden rounded-[22px] border border-[#34446E] bg-[#17264A] shadow-[0_28px_80px_-48px_rgba(3,9,28,0.42)] sm:rounded-[26px]">
        <div className="flex h-12 items-center justify-between border-b border-[#23335D] px-4 sm:h-14 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="grid size-6 place-items-center rounded-md bg-[#8294FF] text-[11px] font-semibold text-[#0C1635]">D</span>
            <span className="font-display text-[13px] font-semibold tracking-[-0.02em] text-[#EEF3FF]">DAYMARK</span>
            <span className="hidden h-4 w-px bg-[#34446E] sm:block" />
            <span className="hidden text-[11px] text-[#A4B2D2] sm:block">Personal workspace</span>
          </div>
          <div className="flex items-center gap-3 text-[#858378]">
            <Search className="size-4" strokeWidth={1.7} aria-hidden />
            <MoreHorizontal className="size-[18px]" aria-hidden />
            <span className="grid size-7 place-items-center rounded-full bg-[#24345F] text-[10px] font-semibold text-[#8294FF]">A</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-[126px_minmax(0,1fr)]">
          <aside className="hidden border-r border-[#23335D] bg-[#132144] px-2.5 py-4 sm:block">
            <p className="mb-3 px-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#8799BE]">Workspace</p>
            <div className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className={`flex h-8 items-center gap-2 rounded-md px-2 text-[10px] font-medium ${item.active ? "bg-[#24376B] text-[#DEE7FF]" : "text-[#858378]"}`}>
                    <Icon className="size-3.5" strokeWidth={1.7} aria-hidden />
                    {item.label}
                  </div>
                );
              })}
            </div>
            <div className="mt-7 border-t border-[#34446E] pt-4">
              <p className="px-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#8799BE]">Your areas</p>
              <div className="mt-3 space-y-3 px-2 text-[10px] text-[#858378]">
                <p className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-[#8294FF]" />Growth</p>
                <p className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-[#FF718D]" />Personal</p>
                <p className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-[#22C8E8]" />Work</p>
              </div>
            </div>
          </aside>

          <div className="min-w-0 p-4 sm:p-5 md:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#8C9DBE]">Your day</p>
                <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.045em] text-[#EEF3FF] sm:text-2xl">Good morning.</h3>
                <p className="mt-1 text-[10px] text-[#858378] sm:text-[11px]">A little clarity goes a long way.</p>
              </div>
              <div className="hidden items-center gap-1.5 rounded-md border border-[#34446E] px-2.5 py-1.5 text-[10px] font-medium text-[#A9B8D8] sm:flex">
                Today <ChevronRight className="size-3" aria-hidden />
              </div>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-[minmax(0,1.22fr)_minmax(145px,0.78fr)]">
              <div className="rounded-xl border border-[#34446E] bg-[#20345E]/75 p-3.5 sm:p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold text-[#E6EDFF]">Today's priorities</p>
                  <span className="text-[9px] tabular-nums text-[#94A5C8]">2 of 3 done</span>
                </div>
                <div className="mt-3.5 space-y-3.5">
                  {TASKS.map((task) => (
                    <div key={task.title} className="flex items-start gap-2.5">
                      <span className={`mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border ${task.complete ? "border-[#8294FF] bg-[#8294FF] text-[#0C1635]" : "border-[#53658E] text-transparent"}`}>
                        <Check className="size-2.5" strokeWidth={3} aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className={`block text-[10px] font-medium leading-4 ${task.complete ? "text-[#94A5C8] line-through" : "text-[#E6EDFF]"}`}>{task.title}</span>
                        <span className="mt-0.5 block text-[9px] text-[#899BBE]">{task.meta}</span>
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#111F43] pt-3 text-[9px] font-medium text-[#8294FF]">
                  <span className="inline-flex items-center gap-1.5"><Plus className="size-3" aria-hidden /> Add a task</span>
                  <span>View all <ArrowUpRight className="ml-0.5 inline size-3" aria-hidden /></span>
                </div>
              </div>

              <div className="rounded-xl bg-[#1B2A52] p-3.5 sm:p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold text-[#E6EDFF]">This week</p>
                  <Activity className="size-3.5 text-[#8294FF]" aria-hidden />
                </div>
                <p className="mt-3 font-display text-2xl font-semibold tracking-[-0.04em] text-[#EEF3FF]">Steady</p>
                <p className="mt-0.5 text-[9px] leading-4 text-[#858378]">Small steps add up.</p>
                <div className="mt-4 flex h-[68px] items-end justify-between gap-1.5" aria-hidden="true">
                  {WEEK.map((item, index) => (
                    <div key={`${item.day}-${index}`} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                      <span className="w-full rounded-t-[3px] bg-[#22C8E8]" style={{ height: item.height }} />
                      <span className="text-[8px] text-[#8C9DBE]">{item.day}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 border-t border-[#34446E] pt-3">
                  <div className="flex items-center justify-between text-[9px]">
                    <span className="text-[#858378]">Weekly focus</span>
                    <span className="font-semibold tabular-nums text-[#DEE7FF]">4 / 5</span>
                  </div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#30416D]">
                    <div className="h-full w-4/5 rounded-full bg-[#8294FF]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#34446E] bg-[#20345E]/65 px-3.5 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#23335D] text-[#8294FF]">
                  <Target className="size-3.5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-semibold text-[#E6EDFF]">Keep your attention on what matters</span>
                  <span className="mt-0.5 block truncate text-[9px] text-[#8C9DBE]">Your priorities, projects and routines in one place</span>
                </span>
              </div>
              <ChevronRight className="size-4 shrink-0 text-[#8C9DBE]" aria-hidden />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const ACTIVITY_BARS = [
  { label: "M", height: "40%" },
  { label: "T", height: "62%" },
  { label: "W", height: "47%" },
  { label: "T", height: "78%" },
  { label: "F", height: "55%" },
  { label: "S", height: "32%" },
  { label: "S", height: "68%" },
];

const HABIT_ROWS = [
  { name: "Reading", days: [true, true, false, true, true, false, true] },
  { name: "Movement", days: [true, false, true, true, false, true, true] },
  { name: "Daily review", days: [true, true, true, true, false, false, true] },
];

export function ProgressPreview() {
  return (
    <div role="img" aria-label="Illustrative weekly progress panel with activity bars and habit check-ins" className="overflow-hidden rounded-[22px] border border-[#34446E] bg-[#17264A] p-5 shadow-[0_22px_65px_-48px_rgba(3,9,28,0.38)] sm:rounded-[26px] sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8C9DBE]">Weekly overview</p>
          <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.04em] text-[#EEF3FF] sm:text-2xl">Your week, in perspective.</h3>
        </div>
        <span className="rounded-md bg-[#20345E] px-2.5 py-1.5 text-[9px] font-medium text-[#A9B8D8]">Last 7 days</span>
      </div>

      <div className="mt-7 rounded-xl bg-[#1B2A52] p-4 sm:p-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] text-[#858378]">Activity rhythm</p>
            <p className="mt-1 font-display text-2xl font-semibold tracking-[-0.045em] text-[#EEF3FF]">A steady pace</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[9px] font-medium text-[#8294FF]">
            <span className="size-1.5 rounded-full bg-[#8294FF]" />
            Activity logged
          </span>
        </div>
        <div className="mt-5 flex h-28 items-end gap-2 sm:h-36 sm:gap-3" aria-hidden="true">
          {ACTIVITY_BARS.map((bar, index) => (
            <div key={`${bar.label}-${index}`} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
              <span className="w-full max-w-10 rounded-t-md bg-[#22C8E8]" style={{ height: bar.height }} />
              <span className="text-[9px] text-[#8C9DBE]">{bar.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] font-semibold text-[#E6EDFF]">Habit check-ins</p>
          <p className="text-[9px] text-[#8C9DBE]">Your routines at a glance</p>
        </div>
        <div className="mt-3 space-y-3.5">
          {HABIT_ROWS.map((habit) => (
            <div key={habit.name} className="flex items-center gap-3">
              <span className="w-[82px] shrink-0 text-[10px] font-medium text-[#B8C5E2]">{habit.name}</span>
              <div className="grid flex-1 grid-cols-7 gap-1.5 sm:gap-2">
                {habit.days.map((done, index) => (
                  <span key={index} className={`grid aspect-square max-h-6 place-items-center rounded-[5px] ${done ? "bg-[#8294FF] text-[#0C1635]" : "bg-[#23335D] text-transparent"}`}>
                    <Check className="size-3" strokeWidth={2.5} aria-hidden />
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#23335D] pt-4 text-[10px]">
        <span className="text-[#858378]">A useful review starts with a clear picture.</span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#8294FF]">Insights <ArrowUpRight className="size-3" aria-hidden /></span>
      </div>
    </div>
  );
}

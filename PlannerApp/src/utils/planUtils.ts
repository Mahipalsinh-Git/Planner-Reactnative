import { PLAN, DayPlan, SectionKey, SECTION_META } from "../data/plan";
import { CompletionMap } from "../types";

export const todayStr = (): string => {
  const d = new Date();
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
};

export type DayStats = { done: number; total: number };

export const dayStats = (
  day: DayPlan,
  completions: CompletionMap,
): DayStats => {
  let done = 0;
  let total = 0;
  for (const s of day.sections) {
    for (const g of s.groups) {
      for (const t of g.tasks) {
        total += 1;
        if (completions[t.id]) done += 1;
      }
    }
  }
  return { done, total };
};

export const overallStats = (
  completions: CompletionMap,
): DayStats & { daysCompleted: number } => {
  let done = 0;
  let total = 0;
  let daysCompleted = 0;
  for (const day of PLAN) {
    const s = dayStats(day, completions);
    done += s.done;
    total += s.total;
    if (s.total > 0 && s.done === s.total) daysCompleted += 1;
  }
  return { done, total, daysCompleted };
};

export type CarriedTask = {
  id: string;
  title: string;
  fromDate: string;
  fromLabel: string;
  fromWeekday: string;
  sectionKey: SectionKey;
  groupTitle?: string;
};

/**
 * Carry-forward: every incomplete task from all days BEFORE `date`
 * rolls into that day (and keeps rolling until it is completed).
 */
export const carriedForward = (
  date: string,
  completions: CompletionMap,
): CarriedTask[] => {
  const items: CarriedTask[] = [];
  for (const day of PLAN) {
    if (day.date >= date) break; // PLAN is sorted ascending
    for (const s of day.sections) {
      for (const g of s.groups) {
        for (const t of g.tasks) {
          if (!completions[t.id]) {
            items.push({
              id: t.id,
              title: t.title,
              fromDate: day.date,
              fromLabel: day.dayLabel,
              fromWeekday: day.weekday,
              sectionKey: s.key,
              groupTitle: g.title,
            });
          }
        }
      }
    }
  }
  return items;
};

/** Tasks pending from days before today (backlog). */
export const overdueCount = (completions: CompletionMap): number => {
  const t = todayStr();
  if (t <= PLAN[0].date) return 0;
  const lastDay = PLAN[PLAN.length - 1];
  const end = t > lastDay.date ? lastDay.date : t;
  const beforeEnd = carriedForward(end, completions).length;
  if (t > lastDay.date) {
    const s = dayStats(lastDay, completions);
    return beforeEnd + (s.total - s.done);
  }
  return beforeEnd;
};

export const sectionTitle = (key: SectionKey): string =>
  SECTION_META[key].title;

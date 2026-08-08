import { getDay, PLAN, SECTION_META } from "../data/plan";
import { getCompletions, setTaskDone } from "../store/progressStorage";
import { carriedForward, todayStr } from "../utils/planUtils";

export type Hex = `#${string}`;
const hex = (c: string): Hex => c as Hex;

export const WIDGET_NAME = "TodayTasks";

export const WIDGET_COLORS = {
  ink: "#1A1D26" as Hex,
  muted: "#6B7280" as Hex,
  faint: "#C4C9D6" as Hex,
  amber: "#F59E0B" as Hex,
  amberSoft: "#FEF6E7" as Hex,
  border: "#E8EAF2" as Hex,
  primary: "#5B5FEF" as Hex,
  green: "#10B981" as Hex,
};

export type WidgetRow = {
  key: string;
  kind: "category" | "sub" | "task";
  text: string;
  color: Hex;
  soft?: Hex;
  countText?: string;
  done?: boolean;
  taskId?: string;
};

export type WidgetModel = {
  dayLabel: string;
  weekday: string;
  done: number;
  total: number;
  rows: WidgetRow[];
  emptyMessage?: string;
};

export async function readCompletions(): Promise<Record<string, boolean>> {
  try {
    return await getCompletions();
  } catch {
    return {};
  }
}

export async function toggleTaskInStorage(id: string): Promise<void> {
  const completions = await getCompletions();
  await setTaskDone(id, !completions[id]);
}

export async function buildWidgetModel(): Promise<WidgetModel> {
  const completions = await readCompletions();
  const today = todayStr();
  const day = getDay(today);

  if (!day) {
    return {
      dayLabel: "",
      weekday: "",
      done: 0,
      total: 0,
      rows: [],
      emptyMessage:
        today < PLAN[0].date
          ? "Plan starts 08-Aug 🎯"
          : "Plan complete — great work! 🎉",
    };
  }

  const rows: WidgetRow[] = [];
  let done = 0;
  let total = 0;

  // Carried-forward tasks first
  const carried = carriedForward(day.date, completions);
  if (carried.length > 0) {
    rows.push({
      key: "carried",
      kind: "category",
      text: "CARRIED FORWARD",
      color: WIDGET_COLORS.amber,
      soft: WIDGET_COLORS.amberSoft,
      countText: `${carried.length}`,
    });
    carried.forEach((c) => {
      total += 1;
      const isDone = !!completions[c.id];
      if (isDone) done += 1;
      rows.push({
        key: c.id,
        kind: "task",
        text: `${c.title} (from ${c.fromLabel})`,
        color: hex(SECTION_META[c.sectionKey].color),
        done: isDone,
        taskId: c.id,
      });
    });
  }

  // Today's sections
  for (const s of day.sections) {
    const meta = SECTION_META[s.key];
    const allTasks = s.groups.flatMap((g) => g.tasks);
    if (allTasks.length === 0) continue;
    const secDone = allTasks.filter((t) => completions[t.id]).length;
    total += allTasks.length;
    done += secDone;

    rows.push({
      key: s.key,
      kind: "category",
      text: meta.title.toUpperCase(),
      color: hex(meta.color),
      soft: hex(meta.soft),
      countText: `${secDone}/${allTasks.length}`,
    });

    for (const g of s.groups) {
      if (g.title) {
        rows.push({
          key: `${s.key}:${g.key}`,
          kind: "sub",
          text: g.title,
          color: WIDGET_COLORS.muted,
        });
      }
      for (const t of g.tasks) {
        rows.push({
          key: t.id,
          kind: "task",
          text: t.title,
          color: hex(meta.color),
          done: !!completions[t.id],
          taskId: t.id,
        });
      }
    }
  }

  return {
    dayLabel: day.dayLabel,
    weekday: day.weekday,
    done,
    total,
    rows,
  };
}

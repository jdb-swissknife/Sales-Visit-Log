/**
 * Full Tailwind class strings for the eight Savannah zones.
 * Kept in the app source so the compiler sees them.
 */
export interface ZoneStyle {
  border: string;
  bg: string;
  badge: string;
  dot: string;
}

export const ZONE_STYLES: Record<number, ZoneStyle> = {
  1: {
    border: "border-l-sky-500",
    bg: "bg-sky-50 dark:bg-sky-950/30",
    badge: "bg-sky-100 text-sky-900 dark:bg-sky-900 dark:text-sky-100",
    dot: "bg-sky-500",
  },
  2: {
    border: "border-l-emerald-500",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    badge: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900 dark:text-emerald-100",
    dot: "bg-emerald-500",
  },
  3: {
    border: "border-l-amber-500",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    badge: "bg-amber-100 text-amber-950 dark:bg-amber-900 dark:text-amber-100",
    dot: "bg-amber-500",
  },
  4: {
    border: "border-l-violet-500",
    bg: "bg-violet-50 dark:bg-violet-950/30",
    badge: "bg-violet-100 text-violet-900 dark:bg-violet-900 dark:text-violet-100",
    dot: "bg-violet-500",
  },
  5: {
    border: "border-l-cyan-500",
    bg: "bg-cyan-50 dark:bg-cyan-950/30",
    badge: "bg-cyan-100 text-cyan-950 dark:bg-cyan-900 dark:text-cyan-100",
    dot: "bg-cyan-500",
  },
  6: {
    border: "border-l-rose-500",
    bg: "bg-rose-50 dark:bg-rose-950/30",
    badge: "bg-rose-100 text-rose-900 dark:bg-rose-900 dark:text-rose-100",
    dot: "bg-rose-500",
  },
  7: {
    border: "border-l-orange-500",
    bg: "bg-orange-50 dark:bg-orange-950/30",
    badge: "bg-orange-100 text-orange-950 dark:bg-orange-900 dark:text-orange-100",
    dot: "bg-orange-500",
  },
  8: {
    border: "border-l-indigo-500",
    bg: "bg-indigo-50 dark:bg-indigo-950/30",
    badge: "bg-indigo-100 text-indigo-900 dark:bg-indigo-900 dark:text-indigo-100",
    dot: "bg-indigo-500",
  },
};

export function zoneStyle(dayNumber: number): ZoneStyle {
  return (
    ZONE_STYLES[dayNumber] ?? {
      border: "border-l-border",
      bg: "bg-muted/40",
      badge: "bg-muted text-muted-foreground",
      dot: "bg-muted-foreground",
    }
  );
}

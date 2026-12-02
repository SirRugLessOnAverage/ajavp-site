const ESCALAO_BADGE_STYLES: Record<string, string> = {
  "sub-7":
    "bg-sky-50 dark:bg-sky-500/15 border-sky-200 dark:border-sky-500/30 text-sky-800 dark:text-sky-300",
  "sub-9":
    "bg-amber-50 dark:bg-amber-500/15 border-amber-200 dark:border-amber-500/30 text-amber-800 dark:text-amber-300",
  "sub-11":
    "bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300",
  "sub-13":
    "bg-indigo-50 dark:bg-indigo-500/15 border-indigo-200 dark:border-indigo-500/30 text-indigo-800 dark:text-indigo-300",
  "sub-15-feminino":
    "bg-rose-50 dark:bg-rose-500/15 border-rose-200 dark:border-rose-500/30 text-rose-800 dark:text-rose-300",
  "sub-16":
    "bg-purple-50 dark:bg-purple-500/15 border-purple-200 dark:border-purple-500/30 text-purple-800 dark:text-purple-300",
};

const DEFAULT_ESCALAO_BADGE_STYLE =
  "bg-slate-100 dark:bg-slate-700/40 border-slate-200 dark:border-slate-600/40 text-slate-800 dark:text-slate-200";

/** Normalizes an escalao identifier (e.g. "sub-11", "seniores") for display. */
export function formatEscalaoLabel(raw?: string | null): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const subFemMatch = trimmed.match(/^sub[-\s]?(\d+)[-\s]+fem(?:inino)?$/i);
  if (subFemMatch) return `Sub-${subFemMatch[1]} Feminino`;
  const subMatch = trimmed.match(/^sub[-\s]?(\d+)$/i);
  if (subMatch) return `Sub-${subMatch[1]}`;
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

/** Returns distinct Tailwind classes per escalao for quick visual scanning. */
export function getEscalaoBadgeStyle(escalao: string): string {
  const key = escalao.trim().toLowerCase().replace(/\s+/g, "-");
  return ESCALAO_BADGE_STYLES[key] ?? DEFAULT_ESCALAO_BADGE_STYLE;
}

/** Prepends the escalao to a match title unless already mentioned. */
export function formatTitleWithEscalao(title: string, escalao?: string): string {
  if (!escalao) return title;
  const normalizedTitle = title.toLowerCase();
  const normalizedEscalao = escalao.toLowerCase();
  const numericVariant = normalizedEscalao.replace("-", " ");
  if (
    normalizedTitle.includes(normalizedEscalao) ||
    normalizedTitle.includes(numericVariant)
  ) {
    return title;
  }
  return `${escalao} • ${title}`;
}

/**
 * Strips mixed multi-competition suffixes from futsal round labels so each card
 * eyebrow reflects only that specific match's round.
 */
export function cleanFutsalEyebrowLabel(
  jornadaLabel: string,
  category: string,
  notes?: string
): { categoryLabel: string; usedNoteAsRound: boolean } {
  const trimmedNotes = notes?.trim();
  if (category.trim().toLowerCase() === "sub-7" && trimmedNotes) {
    const roundMatch = trimmedNotes.match(/^\d+ª\s*Jornada$/i);
    if (roundMatch) {
      return {
        categoryLabel: `Futsal • ${trimmedNotes}`,
        usedNoteAsRound: true,
      };
    }
  }

  if (
    jornadaLabel.toLowerCase().includes("taça") &&
    trimmedNotes?.toLowerCase().includes("taça")
  ) {
    return {
      categoryLabel: "Futsal • Taça Concelhia",
      usedNoteAsRound: false,
    };
  }

  const baseLabel = jornadaLabel.split("&")[0]?.trim() || jornadaLabel;
  return {
    categoryLabel: `Futsal • ${baseLabel}`,
    usedNoteAsRound: false,
  };
}

export interface SpotlightSelectableItem {
  dateStr: string;
  escalao?: string;
  categoryLabel: string;
  timeLabel: string;
  title: string;
  isAjavpMatch?: boolean;
}

export function matchesSelectedEscalao(
  item: Pick<SpotlightSelectableItem, "escalao" | "categoryLabel" | "title" | "timeLabel">,
  meuEscalao: string
): boolean {
  const normalizedTarget = meuEscalao.trim().toLowerCase();
  if (!normalizedTarget || normalizedTarget === "todos") return true;

  const isSub15Fem = /sub[-\s]?15\s*fem/.test(normalizedTarget);
  const haystack = item.escalao
    ? item.escalao.toLowerCase().replace(/-/g, " ")
    : `${item.categoryLabel} ${item.title} ${item.timeLabel}`.toLowerCase();

  if (isSub15Fem) {
    return /sub[-\s]?15\s*fem/.test(haystack);
  }

  return haystack.includes(normalizedTarget.replace(/-/g, " ")) || haystack.includes(normalizedTarget);
}

/**
 * Returns all chronological events occurring on the same day as the next
 * target event (filtered by `meuEscalao` when a specific age group is active).
 */
export function getSpotlightDayEvents<T extends SpotlightSelectableItem>(
  items: T[],
  meuEscalao: string
): T[] {
  if (items.length === 0) return [];

  const normalizedEscalao = meuEscalao.trim().toLowerCase();
  const hasSpecificEscalao = normalizedEscalao !== "" && normalizedEscalao !== "todos";

  const matchesEscalao = (item: T) => matchesSelectedEscalao(item, meuEscalao);

  const anchor = hasSpecificEscalao
    ? items.find((i) => i.isAjavpMatch && matchesEscalao(i)) ??
      items.find(matchesEscalao) ??
      items.find((i) => i.isAjavpMatch) ??
      items[0]
    : items.find((i) => i.isAjavpMatch) ?? items[0];

  if (!anchor) return [];

  const sameDay = items.filter((i) => i.dateStr === anchor.dateStr);
  if (hasSpecificEscalao) {
    const filteredSameDay = sameDay.filter(matchesEscalao);
    if (filteredSameDay.length > 0) return filteredSameDay;
  }

  return sameDay;
}

/** Formats a compact pill label for Spotlight day-carousel navigation. */
export function formatSpotlightPillLabel(item: SpotlightSelectableItem): string {
  const compactTime =
    item.timeLabel.match(/\d{1,2}h\d{2}/i)?.[0] || item.timeLabel.slice(0, 12);
  if (item.escalao) {
    return `${item.escalao} • ${compactTime}`;
  }
  const shortCategory = item.categoryLabel.split("•")[0]?.trim() || item.title;
  return `${shortCategory} • ${compactTime}`;
}

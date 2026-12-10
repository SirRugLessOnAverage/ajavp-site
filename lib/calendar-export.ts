/**
 * Utilitário universal para exportação de eventos desportivos para a agenda do utilizador
 * Compatível com Google Calendar e download de ficheiro .ics padrão (Apple Calendar, Outlook, telemóveis).
 */

export interface CalendarEventData {
  title: string;
  description: string;
  location: string;
  dateStr: string; // YYYY-MM-DD
  timeStr: string; // ex: "09:00", "09h00", "14:30"
  durationMinutes?: number;
}

function parseDateComponents(dateStr: string): { ano: number; mes: number; dia: number } {
  const matchYmd = dateStr.match(/(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
  if (matchYmd) {
    return {
      ano: Number(matchYmd[1]),
      mes: Number(matchYmd[2]),
      dia: Number(matchYmd[3]),
    };
  }

  const matchDmy = dateStr.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
  if (matchDmy) {
    return {
      dia: Number(matchDmy[1]),
      mes: Number(matchDmy[2]),
      ano: Number(matchDmy[3]),
    };
  }

  return { ano: 2026, mes: 11, dia: 14 };
}

function getLisbonOffsetMinutes(refUtcDate: Date): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Lisbon",
    timeZoneName: "shortOffset",
  }).formatToParts(refUtcDate);

  const tzValue = parts.find((p) => p.type === "timeZoneName")?.value ?? "GMT";
  const offsetMatch = tzValue.match(/(?:GMT|UTC)([+-])(\d{1,2})(?::(\d{2}))?/);
  if (!offsetMatch) return 0;

  const sign = offsetMatch[1] === "-" ? -1 : 1;
  const hours = Number(offsetMatch[2]);
  const mins = Number(offsetMatch[3] ?? 0);
  return sign * (hours * 60 + mins);
}

export function parseEventTime(dateStr: string, timeStr: string, durationMinutes = 75) {
  const { ano, mes, dia } = parseDateComponents(dateStr);
  let hora = 9;
  let minuto = 0;

  const matchHora = timeStr.match(/(\d{1,2})[:h](\d{2})?/i);
  if (matchHora) {
    hora = parseInt(matchHora[1], 10);
    if (matchHora[2]) minuto = parseInt(matchHora[2], 10);
  }

  // Converter hora local de Portugal (Europe/Lisbon, WET/WEST) para UTC exato
  const localAsUtcMs = Date.UTC(ano, mes - 1, dia, hora, minuto, 0);
  const offsetMinutes = getLisbonOffsetMinutes(new Date(localAsUtcMs));
  const startDate = new Date(localAsUtcMs - offsetMinutes * 60 * 1000);
  const endDate = new Date(startDate.getTime() + durationMinutes * 60 * 1000);

  const formatUtcIso = (d: Date) =>
    d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  return {
    startUtcIso: formatUtcIso(startDate),
    endUtcIso: formatUtcIso(endDate),
    formattedDate: `${dia.toString().padStart(2, "0")}/${mes.toString().padStart(2, "0")}/${ano}`,
    formattedTime: `${hora.toString().padStart(2, "0")}h${minuto.toString().padStart(2, "0")}`,
  };
}

export function getGoogleCalendarUrl(event: CalendarEventData): string {
  const { startUtcIso, endUtcIso } = parseEventTime(
    event.dateStr,
    event.timeStr,
    event.durationMinutes
  );

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    event.title
  )}&dates=${startUtcIso}/${endUtcIso}&details=${encodeURIComponent(
    event.description
  )}&location=${encodeURIComponent(event.location)}`;
}

export function downloadIcsFile(event: CalendarEventData, filenamePrefix = "ajavp-jogo"): void {
  if (typeof window === "undefined") return;

  const { startUtcIso, endUtcIso } = parseEventTime(
    event.dateStr,
    event.timeStr,
    event.durationMinutes
  );

  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AJAVP//XL JIF 2026-2027//PT",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@ajavp.pt`,
    `DTSTAMP:${startUtcIso}`,
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${event.description.replace(/\n/g, "\\n")}`,
    `LOCATION:${event.location}`,
    `DTSTART:${startUtcIso}`,
    `DTEND:${endUtcIso}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([icsLines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const link = document.createElement("a");
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute("download", `${filenamePrefix}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

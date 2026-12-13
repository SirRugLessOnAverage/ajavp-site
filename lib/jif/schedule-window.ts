export function normalizarHoraHHMM(hora?: string): string {
  if (!hora) return "";
  const m = hora.trim().match(/(\d{1,2})[h:](\d{2})/i);
  if (!m) return hora.trim();
  return `${m[1].padStart(2, "0")}:${m[2]}`;
}

export function adicionarMinutosHora(horaHHMM: string, minutosExtras: number): string {
  const [h, m] = horaHHMM.split(":").map(Number);
  if (isNaN(h) || isNaN(m)) return "23:59";
  const total = Math.min(h * 60 + m + minutosExtras, 23 * 60 + 59);
  const hh = String(Math.floor(total / 60)).padStart(2, "0");
  const mm = String(total % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

export function isMatchTimePastToday(timeText: string | undefined, nowTimeStr: string): boolean {
  const horaNorm = normalizarHoraHHMM(timeText);
  if (!/^\d{2}:\d{2}$/.test(horaNorm)) return false;
  return nowTimeStr >= adicionarMinutosHora(horaNorm, 90);
}

export function jornadaJaTerminou(
  meta: { date: string; venueSessions: Array<{ matches: Array<{ time: string }> }> },
  todayStr: string,
  nowTimeStr?: string
): boolean {
  if (meta.date < todayStr) return true;
  if (meta.date > todayStr || !nowTimeStr) return false;

  const horas = meta.venueSessions
    .flatMap((s) => s.matches.map((m) => normalizarHoraHHMM(m.time)))
    .filter((h) => /^\d{2}:\d{2}$/.test(h))
    .sort();

  if (horas.length === 0) return false;
  const ultimaHora = horas[horas.length - 1];
  return nowTimeStr >= adicionarMinutosHora(ultimaHora, 90);
}

import test from "node:test";
import assert from "node:assert/strict";
import { parseEventTime, getGoogleCalendarUrl } from "../lib/calendar-export.ts";

test("Calendar Export: parseEventTime respeita horário de inverno (WET / UTC+0) em Portugal", () => {
  const winter = parseEventTime("2026-12-12", "09h30", 60);
  assert.equal(winter.startUtcIso, "20261212T093000Z");
  assert.equal(winter.endUtcIso, "20261212T103000Z");
  assert.equal(winter.formattedDate, "12/12/2026");
  assert.equal(winter.formattedTime, "09h30");
});

test("Calendar Export: parseEventTime respeita horário de verão (WEST / UTC+1) em Portugal", () => {
  const summer = parseEventTime("2026-06-15", "09:30", 75);
  assert.equal(summer.startUtcIso, "20260615T083000Z");
  assert.equal(summer.endUtcIso, "20260615T094500Z");
  assert.equal(summer.formattedDate, "15/06/2026");
});

test("Calendar Export: parseEventTime aceita formato DD/MM/YYYY e gera URL Google Calendar", () => {
  const parsed = parseEventTime("14/05/2026", "18h00", 60);
  assert.equal(parsed.startUtcIso, "20260514T170000Z");
  assert.equal(parsed.formattedDate, "14/05/2026");

  const url = getGoogleCalendarUrl({
    title: "AJAVP vs Mindelo",
    description: "Jogo JIF",
    location: "Pavilhão de Mindelo",
    dateStr: "14/05/2026",
    timeStr: "18h00",
    durationMinutes: 60,
  });
  assert.ok(url.startsWith("https://calendar.google.com/calendar/render?action=TEMPLATE"));
  assert.ok(url.includes("dates=20260514T170000Z/20260514T180000Z"));
});

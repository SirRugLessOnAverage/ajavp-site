"use client";

import { useEffect, useState } from "react";

export const JOGO_LAUNCH_AT = "2026-12-19T14:00:00Z";
export const JOGO_ARCADE_URL = "https://arcade.ajavp.pt/";

export interface JogoCountdown {
  launched: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function isJogoLancado(now: Date = new Date()): boolean {
  return now.getTime() >= Date.parse(JOGO_LAUNCH_AT);
}

export function getJogoCountdown(now: Date = new Date()): JogoCountdown {
  const diffMs = Date.parse(JOGO_LAUNCH_AT) - now.getTime();
  if (diffMs <= 0) {
    return { launched: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { launched: false, days, hours, minutes, seconds };
}

export function useJogoCountdown(): JogoCountdown & { ready: boolean } {
  const [ready, setReady] = useState(false);
  const [countdown, setCountdown] = useState<JogoCountdown>({
    launched: false,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const update = () => setCountdown(getJogoCountdown(new Date()));
    update();
    setReady(true);

    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return { ...countdown, ready };
}

"use client";

/* eslint-disable react-hooks/purity */
import { useEffect, useMemo, useState } from "react";

const fallbackTargetDate = "2026-11-08T00:00:00+05:30";
const initialParts: CountdownParts = {
  days: 91,
  hours: 0,
  mins: 0,
  secs: 0,
};

export type CountdownParts = {
  days: number;
  hours: number;
  mins: number;
  secs: number;
};

function getParts(target: number): CountdownParts {
  const distance = Math.max(0, target - Date.now());
  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance / 3_600_000) % 24),
    mins: Math.floor((distance / 60_000) % 60),
    secs: Math.floor((distance / 1000) % 60),
  };
}

export default function useCountdown() {
  const target = useMemo(() => {
    const configuredTarget = process.env.NEXT_PUBLIC_COUNTDOWN_TARGET_DATE || fallbackTargetDate;
    const targetTime = new Date(configuredTarget).getTime();
    return Number.isNaN(targetTime) ? new Date(fallbackTargetDate).getTime() : targetTime;
  }, []);
  const [parts, setParts] = useState<CountdownParts>(initialParts);

  useEffect(() => {
    setParts(getParts(target));
    const timer = window.setInterval(() => setParts(getParts(target)), 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  return parts;
}

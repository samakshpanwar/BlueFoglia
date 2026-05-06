"use client";

/* eslint-disable react-hooks/purity */
import { useEffect, useMemo, useState } from "react";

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
  const target = useMemo(() => Date.now() + 90 * 86_400_000, []);
  const [parts, setParts] = useState<CountdownParts>(() => getParts(target));

  useEffect(() => {
    const timer = window.setInterval(() => setParts(getParts(target)), 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  return parts;
}

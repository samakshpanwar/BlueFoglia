export type WaitlistEntry = {
  name: string;
  email: string;
  joinedAt: string;
};

export const WAITLIST_KEY = "bf_waitlist";

export function saveWaitlistEntry(entry: WaitlistEntry) {
  if (typeof window === "undefined") return;
  const existing = window.localStorage.getItem(WAITLIST_KEY);
  const entries: WaitlistEntry[] = existing ? JSON.parse(existing) : [];
  window.localStorage.setItem(WAITLIST_KEY, JSON.stringify([...entries, entry]));
}

export function hasJoinedWaitlist() {
  if (typeof window === "undefined") return false;
  return Boolean(window.localStorage.getItem(WAITLIST_KEY));
}

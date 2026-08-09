import { NextResponse } from "next/server";

type WaitlistRequest = {
  name?: unknown;
  email?: unknown;
};

class WaitlistSetupError extends Error {}
class WaitlistDeliveryError extends Error {}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const scriptUrl = process.env.WAITLIST_GOOGLE_SCRIPT_URL;
    const scriptSecret = process.env.WAITLIST_SCRIPT_SECRET;

    if (!scriptUrl) {
      throw new WaitlistSetupError("Add WAITLIST_GOOGLE_SCRIPT_URL to .env.local, then restart the dev server.");
    }

    const body = (await request.json()) as WaitlistRequest;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!name || !emailPattern.test(email)) {
      return NextResponse.json({ message: "Please enter a valid name and email." }, { status: 400 });
    }

    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        name,
        email,
        secret: scriptSecret,
        source: "blue-foglia-coming-soon",
        joinedAt: new Date().toISOString(),
      }),
      cache: "no-store",
    });

    const result = (await response.json().catch(() => null)) as { ok?: boolean; message?: string } | null;

    if (!response.ok || !result?.ok) {
      throw new WaitlistDeliveryError(result?.message || `Google Apps Script failed with status ${response.status}.`);
    }

    return NextResponse.json({ message: "Registered successfully." });
  } catch (error) {
    console.error("Waitlist signup failed", error);
    const isExpectedWaitlistError = error instanceof WaitlistSetupError || error instanceof WaitlistDeliveryError;
    const message =
      process.env.NODE_ENV === "development" && isExpectedWaitlistError
        ? error.message
        : "We could not register you right now. Please try again.";

    return NextResponse.json({ message }, { status: 500 });
  }
}

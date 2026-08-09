This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

## Waitlist Google Sheet

The notify form posts to `/api/waitlist`, which forwards the signup to a Google Apps Script web app. The script stores each signup in Google Sheets and emails you.

Create a Google Sheet with these headers in row 1:

```text
Joined At | Name | Email | Source
```

In the Sheet, open Extensions > Apps Script and paste this:

```js
const SHEET_NAME = "Sheet1";
const NOTIFY_EMAIL = "your-email@example.com";
const SECRET = "change-this-to-a-random-secret";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    if (SECRET && data.secret !== SECRET) {
      return jsonResponse({ ok: false, message: "Unauthorized." });
    }

    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim().toLowerCase();
    const source = String(data.source || "website").trim();
    const joinedAt = data.joinedAt || new Date().toISOString();

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ ok: false, message: "Invalid name or email." });
    }

    const sheet = getWaitlistSheet();
    sheet.appendRow([joinedAt, name, email, source]);

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: "New Blue Foglia waitlist signup",
      htmlBody: ownerEmailHtml(name, email),
      body: `${name} joined the Blue Foglia waitlist.\n\nEmail: ${email}`,
    });

    MailApp.sendEmail({
      to: email,
      subject: "You're on the Blue Foglia waitlist",
      name: "Blue Foglia",
      htmlBody: confirmationEmailHtml(name),
      body: `Hi ${name},\n\nYou're on the Blue Foglia waitlist. We'll email you as soon as the title drops.\n\nBlue Foglia Publishing`,
    });

    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, message: String(error) });
  }
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}

function getWaitlistSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

  if (!spreadsheet) {
    throw new Error("No active spreadsheet found. Open the Google Sheet, then use Extensions > Apps Script from that Sheet.");
  }

  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
    sheet.appendRow(["Joined At", "Name", "Email", "Source"]);
  }

  return sheet;
}

function ownerEmailHtml(name, email) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 560px; color: #172033; line-height: 1.6;">
      <div style="border: 1px solid #f3bdd0; border-radius: 16px; overflow: hidden;">
        <div style="background: #ff4f8b; color: #fff; padding: 18px 22px;">
          <h2 style="margin: 0; font-size: 22px;">New waitlist signup</h2>
        </div>
        <div style="background: #fff8fb; padding: 22px;">
          <p style="margin: 0 0 12px;"><strong>${escapeHtml(name)}</strong> joined the Blue Foglia waitlist.</p>
          <p style="margin: 0;">Email: <a style="color: #8b6bb1;" href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
        </div>
      </div>
    </div>
  `;
}

function confirmationEmailHtml(name) {
  return `
    <div style="margin: 0; padding: 0; background: #fdf6f0;">
      <div style="max-width: 620px; margin: 0 auto; padding: 28px 16px; font-family: Arial, sans-serif; color: #172033;">
        <div style="border-radius: 20px; overflow: hidden; border: 1px solid #f2c3d5; background: #ffffff;">
          <div style="background: #243b6b; padding: 28px 24px; text-align: center;">
            <p style="margin: 0; color: #ffb3d1; font-size: 13px; letter-spacing: 1px; text-transform: uppercase;">Blue Foglia Publishing</p>
            <h1 style="margin: 10px 0 0; color: #ffffff; font-size: 28px; line-height: 1.2;">You're on the list</h1>
          </div>
          <div style="padding: 30px 24px;">
            <p style="margin: 0 0 16px; font-size: 18px;">Hi ${escapeHtml(name)},</p>
            <p style="margin: 0 0 16px; font-size: 16px; line-height: 1.7;">
              You are officially registered for Blue Foglia updates. We will email you as soon as the title drops.
            </p>
            <div style="margin: 24px 0; padding: 18px; border-left: 4px solid #ff4f8b; background: #fff4f8;">
              <p style="margin: 0; font-size: 15px; line-height: 1.6;">
                Something romantic, dramatic, and very hold-it-in-your-hands is coming soon.
              </p>
            </div>
            <p style="margin: 0; font-size: 16px;">With love,<br><strong>Blue Foglia Publishing</strong></p>
          </div>
          <div style="background: #f7edf4; padding: 16px 24px; text-align: center;">
            <p style="margin: 0; font-size: 12px; color: #6d6470;">You received this because you joined the Blue Foglia waitlist.</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[character]));
}
```

Deploy the script with Deploy > New deployment > Web app:

- Execute as: Me
- Who has access: Anyone

Copy the Web app URL and create `.env.local`:

```bash
WAITLIST_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
WAITLIST_SCRIPT_SECRET=change-this-to-a-random-secret
NEXT_PUBLIC_COUNTDOWN_TARGET_DATE=2026-11-08T00:00:00+05:30
```

Use the same secret in Apps Script and `.env.local`. Restart the dev server after changing `.env.local`.

Add the same environment variables in your hosting provider before deploying.

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

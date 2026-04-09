import { google } from "googleapis";
import type { SignupData } from "./db";

const SCOPES = ["https://www.googleapis.com/auth/spreadsheets"];

function getAuth() {
  const credentials = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;
  if (!credentials) {
    console.warn("GOOGLE_SERVICE_ACCOUNT_KEY not set — skipping Google Sheets sync");
    return null;
  }

  try {
    const parsed = JSON.parse(credentials);
    return new google.auth.GoogleAuth({
      credentials: parsed,
      scopes: SCOPES,
    });
  } catch {
    console.error("Failed to parse GOOGLE_SERVICE_ACCOUNT_KEY");
    return null;
  }
}

export async function appendToSheet(data: SignupData) {
  const auth = getAuth();
  if (!auth) return;

  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  if (!spreadsheetId) {
    console.warn("GOOGLE_SHEET_ID not set — skipping Google Sheets sync");
    return;
  }

  const sheets = google.sheets({ version: "v4", auth });

  const now = new Date().toISOString();

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Sheet1!A:H",
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [
        [
          data.firstName,
          data.lastName,
          data.email,
          data.company,
          data.phone || "",
          data.agreeWaiver ? "Yes" : "No",
          data.agreeMarketing ? "Yes" : "No",
          now,
        ],
      ],
    },
  });
}

import { NextRequest, NextResponse } from "next/server";
import { insertSignup, type SignupData } from "@/lib/db";
import { appendToSheet } from "@/lib/sheets";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { firstName, lastName, email, company, phone, agreeWaiver, agreeMarketing } =
      body as SignupData;

    // Validate required fields
    if (!firstName?.trim() || !lastName?.trim() || !email?.trim() || !company?.trim()) {
      return NextResponse.json(
        { error: "First name, last name, email, and company are required." },
        { status: 400 }
      );
    }

    if (!agreeWaiver) {
      return NextResponse.json(
        { error: "You must agree to the waiver to participate." },
        { status: 400 }
      );
    }

    // Basic email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    const data: SignupData = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      company: company.trim(),

      phone: phone?.trim() || "",
      agreeWaiver,
      agreeMarketing: agreeMarketing || false,
    };

    // Save to SQLite
    insertSignup(data);

    // Sync to Google Sheets (non-blocking — don't fail the request if Sheets is down)
    appendToSheet(data).catch((err) => {
      console.error("Google Sheets sync failed:", err);
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("Signup error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { getAllSignups } from "@/lib/db";

export async function GET() {
  const signups = getAllSignups() as Array<{
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    company: string;

    phone: string;
    agree_waiver: number;
    agree_marketing: number;
    created_at: string;
  }>;

  const headers = [
    "First Name",
    "Last Name",
    "Email",
    "Company",

    "Phone",
    "Waiver Agreed",
    "Marketing Opt-in",
    "Timestamp",
  ];

  const rows = signups.map((s) =>
    [
      s.first_name,
      s.last_name,
      s.email,
      s.company,

      s.phone,
      s.agree_waiver ? "Yes" : "No",
      s.agree_marketing ? "Yes" : "No",
      s.created_at,
    ]
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename="modex-signups-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}

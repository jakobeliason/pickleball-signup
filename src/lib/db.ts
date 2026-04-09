import path from "path";

export interface SignupData {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  phone?: string;
  agreeWaiver: boolean;
  agreeMarketing: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let db: any = null;

function getDb() {
  if (db) return db;

  try {
    // Dynamic require so Vercel doesn't fail on the native module
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const Database = require("better-sqlite3");
    const DB_PATH = path.join(process.cwd(), "signups.db");
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");

    db.exec(`
      CREATE TABLE IF NOT EXISTS signups (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        first_name TEXT NOT NULL,
        last_name TEXT NOT NULL,
        email TEXT NOT NULL,
        company TEXT NOT NULL,
        phone TEXT DEFAULT '',
        agree_waiver INTEGER NOT NULL DEFAULT 0,
        agree_marketing INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )
    `);
    return db;
  } catch {
    console.warn("SQLite not available — skipping local database storage");
    return null;
  }
}

export function insertSignup(data: SignupData) {
  const database = getDb();
  if (!database) return null;

  const stmt = database.prepare(`
    INSERT INTO signups (first_name, last_name, email, company, phone, agree_waiver, agree_marketing)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  return stmt.run(
    data.firstName,
    data.lastName,
    data.email,
    data.company,
    data.phone || "",
    data.agreeWaiver ? 1 : 0,
    data.agreeMarketing ? 1 : 0
  );
}

export function getAllSignups() {
  const database = getDb();
  if (!database) return [];
  return database.prepare("SELECT * FROM signups ORDER BY created_at DESC").all();
}

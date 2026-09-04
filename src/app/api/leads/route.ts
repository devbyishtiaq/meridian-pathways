import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { applicationSchema, assessmentSchema } from "@/lib/schemas";

/**
 * ============================================================================
 *  LEAD INTAKE — CURRENTLY STUBBED
 * ============================================================================
 *  Submissions are validated server-side and appended to .leads/leads.jsonl
 *  so nothing is silently dropped during development. They are NOT yet
 *  delivered anywhere.
 *
 *  TO GO LIVE, add ONE of these below where marked, then delete this notice:
 *
 *    Email      — `npm i resend`, then send to the admissions inbox.
 *    Database   — `npm i @supabase/supabase-js`, insert into a `leads` table.
 *    CRM        — POST to the CRM's intake endpoint.
 *
 *  NOTE ON FILE UPLOADS: the forms accept documents, but this stub records
 *  only their names and sizes — the files themselves are discarded. Wire up
 *  object storage (S3/R2/Supabase Storage) before telling students to upload
 *  passports or certificates.
 * ============================================================================
 */

const LEADS_DIR = path.join(process.cwd(), ".leads");
const LEADS_FILE = path.join(LEADS_DIR, "leads.jsonl");

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  const files: { field: string; name: string; size: number }[] = [];

  try {
    const contentType = request.headers.get("content-type") ?? "";

    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      const entries: Record<string, unknown> = {};
      for (const [key, value] of form.entries()) {
        if (value instanceof File) {
          if (value.size > 0) {
            files.push({ field: key, name: value.name, size: value.size });
          }
        } else {
          entries[key] = value === "true" ? true : value === "false" ? false : value;
        }
      }
      payload = entries;
    } else {
      payload = await request.json();
    }
  } catch {
    return NextResponse.json({ error: "Malformed request body." }, { status: 400 });
  }

  const kind = payload.kind === "application" ? "application" : "assessment";
  const schema = kind === "application" ? applicationSchema : assessmentSchema;

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    // Field-level errors so the client can highlight the exact inputs.
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path.join(".");
      if (field && !fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors },
      { status: 422 },
    );
  }

  const record = {
    kind,
    receivedAt: new Date().toISOString(),
    data: parsed.data,
    files,
  };

  try {
    await mkdir(LEADS_DIR, { recursive: true });
    await appendFile(LEADS_FILE, `${JSON.stringify(record)}\n`, "utf8");
  } catch (error) {
    // Never fail the student's submission because local persistence failed.
    console.error("[leads] could not write to .leads/leads.jsonl", error);
  }

  console.info(
    `[leads] ${kind} received from ${parsed.data.email}` +
      (files.length ? ` with ${files.length} file(s)` : ""),
  );

  // ---- ADD REAL DELIVERY HERE (email / database / CRM) --------------------

  return NextResponse.json({ ok: true, kind }, { status: 200 });
}

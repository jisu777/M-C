import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { createLicenseCode, normalizeCode } from "@/lib/code";
import { createLicense, insertLicenses, listLicenses } from "@/lib/license-store";

export async function POST(request: NextRequest) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const body = await request.json().catch(() => ({}));
  const count = Math.max(1, Math.min(Number(body.count ?? 100), 1000));
  const maxActivations = Math.max(1, Math.min(Number(body.maxActivations ?? 1), 20));
  const expiresAt = body.expiresAt ? new Date(body.expiresAt).toISOString() : null;
  const note = typeof body.note === "string" && body.note.trim() ? body.note.trim() : null;

  const existing = new Set((await listLicenses()).map((item) => item.normalizedCode));
  const created = [];
  const pending = new Set<string>();

  while (created.length < count) {
    const code = createLicenseCode();
    const normalizedCode = normalizeCode(code);
    if (existing.has(normalizedCode) || pending.has(normalizedCode)) {
      continue;
    }

    pending.add(normalizedCode);
    created.push(createLicense({ code, normalizedCode, maxActivations, expiresAt, note }));
  }

  const saved = await insertLicenses(created);
  return NextResponse.json({ ok: true, count: saved.length, licenses: saved });
}

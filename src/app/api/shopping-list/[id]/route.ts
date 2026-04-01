import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { sessionCookieName } from "@/lib/constants";
import { getSql, hasDatabaseUrl } from "@/lib/db";

type UpdateEntryPayload = {
  quantity?: number;
  completed?: boolean;
};

async function getSessionId() {
  const cookieStore = await cookies();
  return cookieStore.get(sessionCookieName)?.value ?? null;
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const sessionId = await getSessionId();
  const { id } = await context.params;

  if (!sessionId || !hasDatabaseUrl()) {
    return NextResponse.json({ error: "Session unavailable" }, { status: 400 });
  }

  const sql = getSql();

  if (!sql) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 500 });
  }

  const body = (await request.json()) as UpdateEntryPayload;

  if (typeof body.quantity === "number") {
    await sql`
      UPDATE shopping_list_entries
      SET quantity = ${Math.max(1, Math.floor(body.quantity))}, updated_at = NOW()
      WHERE id = ${id} AND session_id = ${sessionId}
    `;
  }

  if (typeof body.completed === "boolean") {
    await sql`
      UPDATE shopping_list_entries
      SET completed = ${body.completed}, updated_at = NOW()
      WHERE id = ${id} AND session_id = ${sessionId}
    `;
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const sessionId = await getSessionId();
  const { id } = await context.params;

  if (!sessionId || !hasDatabaseUrl()) {
    return NextResponse.json({ error: "Session unavailable" }, { status: 400 });
  }

  const sql = getSql();

  if (!sql) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 500 });
  }

  await sql`
    DELETE FROM shopping_list_entries
    WHERE id = ${id} AND session_id = ${sessionId}
  `;

  return NextResponse.json({ ok: true });
}

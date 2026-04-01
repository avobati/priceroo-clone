import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { sessionCookieName } from "@/lib/constants";
import { getGroceryItemById } from "@/lib/data";
import { getSql, hasDatabaseUrl } from "@/lib/db";

type ShoppingListMutation = {
  groceryItemId?: string;
};

function buildSessionId() {
  return crypto.randomUUID();
}

export async function POST(request: Request) {
  const body = (await request.json()) as ShoppingListMutation;

  if (!body.groceryItemId) {
    return NextResponse.json(
      { error: "Missing groceryItemId" },
      { status: 400 },
    );
  }

  const item = await getGroceryItemById(body.groceryItemId);

  if (!item) {
    return NextResponse.json({ error: "Item not found" }, { status: 404 });
  }

  if (!hasDatabaseUrl()) {
    const fallbackResponse = NextResponse.json({
      ok: true,
      mode: "fallback",
      groceryItemId: body.groceryItemId,
    });
    const cookieStore = await cookies();
    if (!cookieStore.get(sessionCookieName)?.value) {
      fallbackResponse.cookies.set(sessionCookieName, buildSessionId(), {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
      });
    }
    return fallbackResponse;
  }

  const sql = getSql();

  if (!sql) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 500 });
  }

  const cookieStore = await cookies();
  let sessionId = cookieStore.get(sessionCookieName)?.value;
  let isNewSession = false;

  if (!sessionId) {
    sessionId = buildSessionId();
    isNewSession = true;
  }

  const entryId = crypto.randomUUID();

  await sql`
    INSERT INTO shopping_list_entries (id, session_id, grocery_item_id, quantity, completed, created_at, updated_at)
    VALUES (${entryId}, ${sessionId}, ${body.groceryItemId}, 1, false, NOW(), NOW())
    ON CONFLICT (session_id, grocery_item_id)
    DO UPDATE SET quantity = shopping_list_entries.quantity + 1, updated_at = NOW()
  `;

  const response = NextResponse.json({ ok: true, groceryItemId: body.groceryItemId });

  if (isNewSession) {
    response.cookies.set(sessionCookieName, sessionId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }

  return response;
}

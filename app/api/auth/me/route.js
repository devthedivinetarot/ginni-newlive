import { NextResponse } from "next/server";
import { createSessionCookieValue, getSessionUser, summarizeAccess } from "@/lib/auth";

export async function GET(req) {
  const user = await getSessionUser();
  const access = summarizeAccess(user);
  // The Divine Tarot app keeps the login as a Bearer token. Hand it a fresh 30-day token each time the app checks,
  // so people who keep using the app stay logged in (the website's cookie works the same way on every login).
  if (user && req.headers.get("x-tdt-app") === "1") {
    return NextResponse.json({ ...access, token: createSessionCookieValue(user.id) }, { headers: { "Cache-Control": "no-store" } });
  }
  return NextResponse.json(access);
}

import { kv } from "@vercel/kv";
import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import { NextResponse } from "next/server";

const VISITOR_COOKIE = "portfolio_visitor_id";
const COUNT_KEY = "portfolio:unique-visitors";

const devVisitors = new Set<string>();

function isKvConfigured() {
  return Boolean(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
}

async function getCount() {
  if (!isKvConfigured()) {
    return devVisitors.size;
  }
  return (await kv.get<number>(COUNT_KEY)) ?? 0;
}

async function registerVisit(visitorId: string | undefined) {
  if (visitorId) {
    return { count: await getCount(), newVisit: false };
  }

  const newId = randomUUID();

  if (isKvConfigured()) {
    const count = await kv.incr(COUNT_KEY);
    return { count, newVisit: true, visitorId: newId };
  }

  devVisitors.add(newId);
  return { count: devVisitors.size, newVisit: true, visitorId: newId };
}

export async function GET() {
  try {
    const count = await getCount();
    return NextResponse.json({ count });
  } catch {
    return NextResponse.json({ count: null });
  }
}

export async function POST() {
  try {
    const cookieStore = await cookies();
    const existing = cookieStore.get(VISITOR_COOKIE)?.value;
    const result = await registerVisit(existing);

    if (!result.newVisit) {
      return NextResponse.json({ count: result.count, newVisit: false });
    }

    const response = NextResponse.json({
      count: result.count,
      newVisit: true,
    });

    response.cookies.set(VISITOR_COOKIE, result.visitorId!, {
      maxAge: 60 * 60 * 24 * 365,
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
    });

    return response;
  } catch {
    return NextResponse.json({ count: null });
  }
}

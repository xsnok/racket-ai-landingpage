import { NextResponse } from "next/server";

import { createServerSupabaseClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type WaitlistRequest = {
  email?: unknown;
  skillLevel?: unknown;
};

export async function POST(request: Request) {
  let body: WaitlistRequest;

  try {
    body = (await request.json()) as WaitlistRequest;
  } catch {
    return NextResponse.json(
      { message: "Send a valid email address to join the waitlist." },
      { status: 400 },
    );
  }

  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const skillLevel =
    typeof body.skillLevel === "string" && body.skillLevel.trim()
      ? body.skillLevel.trim()
      : null;

  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { message: "Enter a valid email address to join the waitlist." },
      { status: 400 },
    );
  }

  try {
    const supabase = createServerSupabaseClient();
    const { error } = await supabase.from("waitlist_signups").insert({
      email,
      skill_level: skillLevel,
      source: "landing_page",
    });

    if (error?.code === "23505") {
      return NextResponse.json({
        message: "You are already on the waitlist. See you on court soon.",
      });
    }

    if (error) {
      console.error("Waitlist insert failed", error);
      return NextResponse.json(
        { message: "We could not save your spot yet. Try again soon." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      message: "You are on the waitlist. We will send your beta invite soon.",
    });
  } catch (error) {
    console.error("Waitlist route failed", error);
    return NextResponse.json(
      { message: "Waitlist is not configured yet. Try again soon." },
      { status: 500 },
    );
  }
}

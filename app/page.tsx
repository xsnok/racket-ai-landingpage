"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";

const features = [
  {
    title: "Drill plans that adapt",
    copy: "Tell Racket AI what you are working on and get a focused session before you step on court.",
  },
  {
    title: "Smarter match notes",
    copy: "Track what worked, what broke down, and the one adjustment to bring into your next game.",
  },
  {
    title: "Partner-ready insights",
    copy: "Turn messy rec play into clear reminders for serves, returns, positioning, and shot choices.",
  },
];

const levels = ["New to pickleball", "Rec player", "League player", "Tournament player"];

export default function Home() {
  const [email, setEmail] = useState("");
  const [skillLevel, setSkillLevel] = useState(levels[1]);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, skillLevel }),
      });
      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message ?? "Something went wrong. Try again soon.");
      }

      setStatus("success");
      setMessage(data.message ?? "You are on the waitlist.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Try again soon.",
      );
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7faef] text-[#17351f]">
      <section className="relative isolate px-6 py-8 sm:px-10 lg:px-16">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_10%,rgba(199,242,106,0.62),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(91,189,122,0.22),transparent_28%),linear-gradient(135deg,#f7faef_0%,#eef8df_48%,#fbfcf6_100%)]" />
        <nav className="mx-auto flex max-w-7xl items-center justify-between">
          <a className="flex items-center gap-3 font-semibold tracking-tight" href="#">
            <Image
              src="/racket-ai-logo.png"
              alt="Racket AI logo"
              width={40}
              height={40}
              className="size-10 rounded-2xl shadow-lg shadow-green-900/10"
              priority
            />
            <span>Racket AI</span>
          </a>
          <a
            href="#waitlist"
            className="rounded-full border border-[#3f9f5a]/20 bg-white/70 px-5 py-2 text-sm font-semibold text-[#287a42] shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
          >
            Join waitlist
          </a>
        </nav>

        <div className="mx-auto max-w-6xl pb-20 pt-16 text-center lg:pb-24 lg:pt-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#3f9f5a]/15 bg-white/75 px-4 py-2 text-sm font-medium shadow-sm backdrop-blur">
            <span className="size-2 rounded-full bg-[#61c259]" />
            Private beta opening soon
          </div>
          <h1 className="mx-auto max-w-5xl text-5xl font-black leading-[0.95] tracking-[-0.055em] text-[#17351f] sm:text-6xl lg:text-7xl">
            Pickleball coaching that fits in your pocket.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#3d5a3f] sm:text-xl">
            Racket AI helps you plan better drills, remember what happened in
            matches, and walk onto the court with one clear thing to improve.
          </p>

          <div
            id="waitlist"
            className="mx-auto mt-10 max-w-5xl rounded-[2.5rem] border border-[#3f9f5a]/20 bg-white/90 p-5 text-left shadow-2xl shadow-green-900/10 backdrop-blur sm:p-7 lg:p-8"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#3f9f5a]">
                  Get early access
                </p>
                <h2 className="mt-2 text-3xl font-black tracking-tight text-[#17351f] sm:text-4xl">
                  Join the beta waitlist
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-[#59705b]">
                Be first in line for iOS and Android invites, launch updates,
                and early coaching features.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6">
              <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_240px_170px]">
                <label className="sr-only" htmlFor="email">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="min-h-16 rounded-2xl border border-[#3f9f5a]/20 bg-white px-5 text-lg outline-none transition placeholder:text-[#7b8c70] focus:border-[#3f9f5a]/55 focus:ring-4 focus:ring-[#c7f26a]/40"
                />
                <label className="sr-only" htmlFor="skillLevel">
                  Skill level
                </label>
                <select
                  id="skillLevel"
                  name="skillLevel"
                  value={skillLevel}
                  onChange={(event) => setSkillLevel(event.target.value)}
                  className="min-h-16 rounded-2xl border border-[#3f9f5a]/20 bg-white px-5 text-base outline-none transition focus:border-[#3f9f5a]/55 focus:ring-4 focus:ring-[#c7f26a]/40"
                >
                  {levels.map((level) => (
                    <option key={level}>{level}</option>
                  ))}
                </select>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="min-h-16 rounded-2xl bg-[#3f9f5a] px-8 text-lg font-bold text-white shadow-lg shadow-green-900/15 transition hover:-translate-y-0.5 hover:bg-[#32844b] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {status === "loading" ? "Joining..." : "Join now"}
                </button>
              </div>
              {message ? (
                <p
                  className={`pt-4 text-sm font-medium ${
                    status === "error" ? "text-red-700" : "text-[#2d7f3f]"
                  }`}
                  role="status"
                >
                  {message}
                </p>
              ) : null}
            </form>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {["No spam", "Beta invite priority", "Built for iOS + Android"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-[#eef8df] px-4 py-3 text-center text-sm font-semibold text-[#2f7d45]"
                  >
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="mx-auto grid max-w-6xl gap-4 pb-20 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-4xl border border-[#3f9f5a]/15 bg-white/75 p-6 shadow-sm backdrop-blur"
            >
              <h3 className="text-xl font-black tracking-tight">
                {feature.title}
              </h3>
              <p className="mt-3 leading-7 text-[#4a624d]">{feature.copy}</p>
            </article>
          ))}
        </div>

        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 border-t border-[#3f9f5a]/15 py-8 text-sm text-[#59705b] sm:flex-row sm:items-center">
          <p>Built for the players who keep one more game going.</p>
          <p>Launch list for iOS and Android beta testers.</p>
        </div>
      </section>
    </main>
  );
}

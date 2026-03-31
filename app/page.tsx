import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    label: "Shield",
    desc: "Lock distracting apps behind your vault",
    icon: "🛡️",
    accent: "bg-hot-pink text-white",
  },
  {
    label: "Choose action",
    desc: "Walk, push-ups, squats, or breathwork",
    icon: "⚡",
    accent: "bg-electric-yellow text-volt-black",
  },
  {
    label: "Verify",
    desc: "GPS or camera — real effort, no cheating",
    icon: "📡",
    accent: "bg-mint text-volt-black",
  },
  {
    label: "Refuel",
    desc: "Earn Unlock Minutes + Discipline Points",
    icon: "🔋",
    accent: "bg-indigo text-white",
  },
  {
    label: "Scroll",
    desc: "Use earned time on what you shielded",
    icon: "📱",
    accent: "bg-purple text-white",
  },
  {
    label: "Re-lock",
    desc: "Stay charged — repeat the loop",
    icon: "🔒",
    accent: "bg-orange text-white",
  },
] as const;

const features = [
  {
    title: "Your shield",
    icon: "🛡️",
    tint: "bg-[#ffe0ec]",
    iconBg: "bg-hot-pink",
    body: "Pick the apps that pull you into doomscrolling. They stay locked until you've earned fuel — thick outlines, clear state, no ambiguity.",
  },
  {
    title: "Training map",
    icon: "🗺️",
    tint: "bg-[#d4fae9]",
    iconBg: "bg-mint",
    body: "A path of levels and rewards: walks, reps, chests, and boss nodes. Progress with DP, unlock the next challenge, one step at a time.",
  },
  {
    title: "Earn fuel",
    icon: "🔥",
    tint: "bg-[#e0e0ff]",
    iconBg: "bg-indigo",
    body: "GPS walks, camera-verified push-ups and squats, guided breathwork. Hold to claim with a satisfying ritual — minutes you actually worked for.",
  },
  {
    title: "Social & ranks",
    icon: "🏆",
    tint: "bg-social-pink",
    iconBg: "bg-electric-yellow",
    body: "Social map and weekly leaderboards. Compete in divisions, climb ranks, and see friends — play-first, not another boring utility timer.",
  },
] as const;

const trust = [
  {
    title: "Your data stays on your device",
    icon: "🔐",
    accent: "bg-[#d4fae9]",
  },
  {
    title: "Movement rewards your runs with minutes",
    icon: "🏃",
    accent: "bg-[#d4fae9]",
  },
  {
    title: "We never sell your data. Ever.",
    icon: "🚫",
    accent: "bg-[#ffe0ec]",
  },
] as const;

const activities = [
  { name: "GPS Walk", reward: "1 km = 20 min + 100 DP", color: "bg-mint", badge: "GPS Verified" },
  { name: "Push-ups", reward: "10 reps = 10 min + 20 DP", color: "bg-indigo", badge: "Camera Verified" },
  { name: "Squats", reward: "15 reps = 15 min + 30 DP", color: "bg-orange", badge: "Camera Verified" },
  { name: "Breathwork", reward: "3 min = 5 min + 15 DP", color: "bg-purple", badge: "Guided" },
] as const;

function SectionTitle({
  kicker,
  children,
}: Readonly<{
  kicker?: string;
  children: React.ReactNode;
}>) {
  return (
    <div className="mb-10 md:mb-12">
      {kicker ? (
        <p className="font-heading text-[10px] font-extrabold uppercase italic tracking-wider text-hot-pink mb-2">
          {kicker}
        </p>
      ) : null}
      <h2 className="font-heading text-2xl md:text-3xl font-extrabold uppercase italic tracking-tight text-volt-black max-w-2xl">
        {children}
      </h2>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-full bg-off-white text-volt-black">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b-2 border-volt-black bg-off-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <Link
            href="/"
            className="flex items-center gap-2 font-heading text-lg font-extrabold italic tracking-tight"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-volt-black bg-hot-pink rotate-3 shadow-sh2 text-sm">
              ⚡
            </span>
            Volt Discipline
          </Link>
          <a
            href="#download"
            className="inline-flex h-11 items-center justify-center rounded-full border-2 border-volt-black bg-hot-pink px-5 text-sm font-extrabold uppercase italic text-volt-black shadow-sh4 transition hover:translate-x-px hover:translate-y-px hover:shadow-sh2"
          >
            Get the app
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="border-b-2 border-volt-black px-6 py-16 md:py-24">
          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[1fr_300px] md:items-center">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border-2 border-volt-black bg-white px-4 py-2 shadow-sh2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-mint/20 text-xs">
                  📚
                </span>
                <span className="text-[11px] font-extrabold uppercase italic tracking-wide text-volt-black">
                  Research-informed habit design
                </span>
              </div>
              <h1 className="font-heading text-4xl sm:text-5xl md:text-[3.25rem] font-extrabold uppercase italic leading-[1.05] tracking-tight mb-5">
                Turn scrolling
                <br />
                into <span className="text-hot-pink">energy</span>
              </h1>
              <p className="text-base md:text-lg font-bold text-muted-fg max-w-xl mb-8 leading-relaxed">
                Real effort. Real screen time. No cheating. Earn Unlock Minutes
                with walks, reps, and breathwork — then unlock what you blocked,
                on your terms.
              </p>
              <div
                id="download"
                className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center"
              >
                <a
                  href="https://www.apple.com/app-store/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 min-w-[200px] items-center justify-center gap-2 rounded-full border-2 border-volt-black bg-hot-pink px-8 text-base font-extrabold uppercase italic text-volt-black shadow-sh4 transition hover:translate-x-px hover:translate-y-px hover:shadow-sh2"
                  aria-label="App Store — replace with your app link when live"
                >
                  <span>🍎</span> App Store
                </a>
                <a
                  href="https://play.google.com/store"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 min-w-[200px] items-center justify-center gap-2 rounded-full border-2 border-volt-black bg-white px-8 text-base font-extrabold uppercase italic text-volt-black shadow-sh4 transition hover:translate-x-px hover:translate-y-px hover:shadow-sh2"
                  aria-label="Google Play — replace with your app link when live"
                >
                  <span>▶️</span> Google Play
                </a>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <div className="relative rounded-[24px] border-[3px] border-volt-black bg-cream p-8 shadow-sh8 rotate-2">
                <Image
                  src="/mascot-volt.svg"
                  alt="Volt, the battery mascot"
                  width={134}
                  height={152}
                  className="mx-auto w-[160px] h-auto md:w-[180px]"
                  priority
                />
                <p className="mt-4 text-center text-[11px] font-extrabold uppercase italic text-volt-black">
                  Meet Volt — your battery buddy
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core loop */}
        <section className="border-b-2 border-volt-black bg-white px-6 py-16 md:py-20">
          <div className="mx-auto max-w-5xl">
            <SectionTitle kicker="The loop">How it works</SectionTitle>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((s, i) => (
                <li
                  key={s.label}
                  className="group rounded-[20px] border-2 border-volt-black bg-off-white p-5 shadow-sh4 transition hover:-translate-y-0.5 hover:shadow-sh8"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-volt-black text-lg shadow-sh2 ${s.accent}`}
                    >
                      {s.icon}
                    </span>
                    <span className="font-mono text-xs font-bold text-muted-fg">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-extrabold uppercase italic">
                    {s.label}
                  </h3>
                  <p className="mt-2 text-sm font-bold text-muted-fg leading-snug">
                    {s.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Features */}
        <section className="border-b-2 border-volt-black px-6 py-16 md:py-20">
          <div className="mx-auto max-w-5xl">
            <SectionTitle kicker="Inside the app">
              Built for discipline, not guilt
            </SectionTitle>
            <div className="grid gap-5 md:grid-cols-2">
              {features.map((f) => (
                <article
                  key={f.title}
                  className={`rounded-[20px] border-2 border-volt-black p-6 shadow-sh4 ${f.tint}`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-volt-black text-xl shadow-sh2 ${f.iconBg}`}
                    >
                      {f.icon}
                    </span>
                    <h3 className="font-heading text-xl font-extrabold uppercase italic">
                      {f.title}
                    </h3>
                  </div>
                  <p className="text-sm font-bold text-volt-black/80 leading-relaxed">
                    {f.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Earn fuel preview */}
        <section className="border-b-2 border-volt-black bg-volt-black px-6 py-16 md:py-20">
          <div className="mx-auto max-w-5xl">
            <p className="font-heading text-[10px] font-extrabold uppercase italic tracking-wider text-hot-pink mb-2">
              Activities
            </p>
            <h2 className="font-heading text-2xl md:text-3xl font-extrabold uppercase italic tracking-tight text-white mb-10">
              Four ways to <span className="text-mint">earn fuel</span>
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {activities.map((a) => (
                <div
                  key={a.name}
                  className="flex items-center gap-4 rounded-[20px] border-2 border-white/20 bg-white/5 p-5"
                >
                  <span
                    className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-volt-black text-2xl shadow-sh2 ${a.color}`}
                  >
                    {a.name === "GPS Walk"
                      ? "🏃"
                      : a.name === "Push-ups"
                        ? "💪"
                        : a.name === "Squats"
                          ? "🦵"
                          : "🧘"}
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-base font-extrabold uppercase italic text-white">
                      {a.name}
                    </p>
                    <p className="mt-1 text-sm font-bold text-hot-pink">
                      {a.reward}
                    </p>
                    <span className="mt-1 inline-block rounded-full border border-white/20 px-2 py-0.5 text-[9px] font-extrabold uppercase text-white/60">
                      {a.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust */}
        <section className="border-b-2 border-volt-black px-6 py-16 md:py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-heading text-2xl md:text-3xl font-extrabold uppercase italic tracking-tight mb-2">
              Volt respects{" "}
              <span className="text-mint">your hustle</span>
            </h2>
            <p className="text-sm font-bold text-muted-fg max-w-2xl mb-10">
              To reward your effort with Unlock Minutes, we need to track
              movement for verified activities. That&apos;s how you earn — not
              how we profit.
            </p>
            <ul className="grid gap-4 md:grid-cols-3">
              {trust.map((t) => (
                <li
                  key={t.title}
                  className={`rounded-[20px] border-2 border-volt-black p-6 shadow-sh4 ${t.accent}`}
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-volt-black bg-white text-2xl shadow-sh2 mb-4">
                    {t.icon}
                  </span>
                  <p className="text-[15px] font-extrabold uppercase tracking-wide leading-snug">
                    {t.title}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-5xl rounded-[28px] border-[3px] border-volt-black bg-volt-black px-8 py-16 text-center shadow-sh8 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-hot-pink/20 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-mint/20 blur-3xl" />
            <div className="relative">
              <Image
                src="/mascot-volt.svg"
                alt=""
                width={67}
                height={76}
                className="mx-auto mb-6 w-16 h-auto"
              />
              <p className="font-heading text-3xl md:text-4xl font-extrabold uppercase italic text-white mb-4">
                Start your discipline path
              </p>
              <p className="text-sm font-bold text-white/60 max-w-lg mx-auto mb-8">
                One step at a time — shield, train, earn, unlock. Download Volt
                Discipline when it hits the stores.
              </p>
              <a
                href="#download"
                className="inline-flex h-14 items-center justify-center rounded-full border-2 border-volt-black bg-electric-yellow px-10 text-base font-extrabold uppercase italic text-volt-black shadow-sh4 transition hover:translate-x-px hover:translate-y-px hover:shadow-sh2"
              >
                Get the app
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t-2 border-volt-black bg-white px-6 py-10">
        <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-volt-black bg-hot-pink rotate-3 shadow-sh2 text-sm">
              ⚡
            </span>
            <div>
              <p className="font-heading text-lg font-extrabold italic">
                Volt Discipline
              </p>
              <p className="text-xs font-bold text-muted-fg">
                Focus &amp; fitness — Unlock Minutes for real effort.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-6 text-xs font-extrabold uppercase tracking-wide">
            <Link
              href="/privacy"
              className="underline decoration-2 underline-offset-4 hover:text-hot-pink"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="underline decoration-2 underline-offset-4 hover:text-hot-pink"
            >
              Terms
            </Link>
            <a
              href="mailto:support@voltdiscipline.com"
              className="underline decoration-2 underline-offset-4 hover:text-hot-pink"
            >
              Contact
            </a>
          </div>
        </div>
        <p className="mx-auto max-w-5xl mt-8 text-[10px] font-bold uppercase tracking-wider text-muted-fg">
          © {new Date().getFullYear()} Volt Discipline. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

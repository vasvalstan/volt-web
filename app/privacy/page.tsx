import Link from "next/link";

export const metadata = {
  title: "Privacy — Volt Discipline",
  description: "Privacy information for Volt Discipline.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-full bg-off-white px-6 py-16 text-volt-black">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="text-sm font-extrabold uppercase italic text-hot-pink underline underline-offset-4"
        >
          ← Home
        </Link>
        <h1 className="mt-8 font-heading text-3xl font-extrabold uppercase italic">
          Privacy
        </h1>
        <p className="mt-6 text-sm font-bold leading-relaxed text-muted-fg">
          Volt Discipline is built with a device-first mindset: we use movement
          and verification to award Unlock Minutes, and we do not sell your
          personal data. This page will be expanded with full policy text before
          public launch. For questions, contact us through the app or your
          distribution channel.
        </p>
      </div>
    </div>
  );
}

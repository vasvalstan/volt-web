import Link from "next/link";

export const metadata = {
  title: "Terms — Volt Discipline",
  description: "Terms of use for Volt Discipline.",
};

export default function TermsPage() {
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
          Terms
        </h1>
        <p className="mt-6 text-sm font-bold leading-relaxed text-muted-fg">
          By using Volt Discipline you agree to use the app responsibly and to
          comply with platform rules (Apple App Store, Google Play) when
          published. Full terms of service will be published here before public
          launch.
        </p>
      </div>
    </div>
  );
}

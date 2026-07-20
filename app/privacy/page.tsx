import Link from "next/link";

export const metadata = {
  title: "Privacy Policy — Volt Discipline",
  description:
    "How Volt Discipline collects, uses, and protects your information. For Google Play, App Store, and web visitors.",
};

const effectiveDate = "April 3, 2026";

function Section({
  id,
  title,
  children,
}: Readonly<{
  id: string;
  title: string;
  children: React.ReactNode;
}>) {
  return (
    <section id={id} className="mt-10 scroll-mt-24">
      <h2 className="font-heading text-xl font-extrabold uppercase italic text-volt-black">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-sm font-bold leading-relaxed text-muted-fg">
        {children}
      </div>
    </section>
  );
}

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
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm font-bold leading-relaxed text-muted-fg">
          Volt Discipline (&quot;Volt,&quot; &quot;we,&quot; &quot;us,&quot; or
          &quot;our&quot;) provides a mobile application and this website. This
          policy describes how we handle personal information in line with
          platform rules and our commitment to transparency, including{" "}
          <a
            href="https://support.google.com/googleplay/android-developer/topic/9877467"
            className="text-hot-pink underline underline-offset-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Play&apos;s expectations for privacy and user data
          </a>
          . If you do not agree, please do not use our services.
        </p>
        <p className="mt-3 text-xs font-bold uppercase tracking-wider text-muted-fg">
          Effective date: {effectiveDate}
        </p>

        <Section id="scope" title="Who this applies to">
          <p>
            This policy applies to visitors of this website and users of the
            Volt Discipline mobile app (including beta or test builds we
            distribute). It does not apply to third-party sites or services we
            link to; their policies govern your use of those services.
          </p>
        </Section>

        <Section id="collect" title="Information we collect">
          <p>
            Depending on how you use Volt, we may collect or process the
            following categories of information:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <span className="text-volt-black">Account and profile.</span>{" "}
              If you create an account, we may collect identifiers such as email,
              username, authentication tokens, and profile settings you choose
              to provide.
            </li>
            <li>
              <span className="text-volt-black">App activity and rewards.</span>{" "}
              Data related to shielded apps, Unlock Minutes, discipline points,
              training progress, challenges, and similar in-app events needed to
              operate the product.
            </li>
            <li>
              <span className="text-volt-black">
                Location and movement (sensitive on mobile).
              </span>{" "}
              For features such as GPS-verified walks, we may collect location
              or movement-related data when you grant permission and start an
              activity. You can revoke location access in your device settings;
              some features will not work without it.
            </li>
            <li>
              <span className="text-volt-black">
                Camera and imagery (sensitive on mobile).
              </span>{" "}
              For camera-verified exercises, the app may access the camera when
              you grant permission and begin verification. Processing may occur
              on your device, on our servers, or both, depending on the
              implementation we use to detect completion fairly and prevent
              abuse. We do not use the camera for unrelated purposes.
            </li>
            <li>
              <span className="text-volt-black">Social and rankings.</span> If
              you use social maps, friends, or leaderboards, we may process
              display names, activity summaries, division or rank, and related
              metadata needed to show those features to you and other users you
              interact with.
            </li>
            <li>
              <span className="text-volt-black">Device and diagnostics.</span>{" "}
              Device type, operating system version, app version, crash logs, and
              performance data to keep the app reliable and secure.
            </li>
            <li>
              <span className="text-volt-black">Support communications.</span>{" "}
              Information you send when you contact us (for example via{" "}
              <a
                href="mailto:support@voltdiscipline.com"
                className="text-hot-pink underline underline-offset-2"
              >
                support@voltdiscipline.com
              </a>
              ), including the content of your message and your contact
              details.
            </li>
            <li>
              <span className="text-volt-black">Website visitors.</span> When
              you browse this site, our hosting provider may automatically log
              technical data such as IP address, approximate region, browser
              type, referring URL, and timestamps. We use this to operate and
              protect the site.
            </li>
          </ul>
        </Section>

        <Section id="use" title="How we use information">
          <p>We use personal information to:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Provide, maintain, and improve Volt Discipline;</li>
            <li>
              Verify eligible activities (for example walks or reps) and award
              Unlock Minutes and related rewards fairly;
            </li>
            <li>
              Operate social and competitive features you choose to use, and
              enforce fair play;
            </li>
            <li>
              Send service-related messages (such as security notices) and
              respond to support requests;
            </li>
            <li>
              Monitor abuse, fraud, and policy violations, and comply with legal
              obligations;
            </li>
            <li>
              Analyze aggregated or de-identified usage to improve the product
              (we do not sell your personal information).
            </li>
          </ul>
        </Section>

        <Section id="legal-bases" title="Legal bases (EEA, UK, Switzerland)">
          <p>
            Where applicable privacy law requires a &quot;legal basis,&quot; we
            rely on: performance of a contract (providing the app and
            features); legitimate interests (security, product improvement,
            fraud prevention), balanced against your rights; consent, where we
            ask for it (for example optional marketing or certain permissions);
            and legal obligation where the law requires us to process data.
          </p>
        </Section>

        <Section id="sharing" title="Sharing and subprocessors">
          <p>
            We do not sell your personal information. We may share information
            with:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Service providers who assist us (for example cloud hosting,
              authentication, analytics, crash reporting, or customer support),
              bound by confidentiality and processing agreements where required;
            </li>
            <li>
              Authorities when required by law, or to protect rights, safety,
              and integrity of users and the public;
            </li>
            <li>
              A successor entity in a merger, acquisition, or asset sale, with
              notice as required by law.
            </li>
          </ul>
        </Section>

        <Section id="retention" title="Retention">
          <p>
            We keep personal information only as long as needed for the
            purposes above, unless a longer period is required by law. When
            data is no longer needed, we delete or de-identify it according to
            our internal schedules and technical capabilities.
          </p>
        </Section>

        <Section id="security" title="Security">
          <p>
            We use administrative, technical, and organizational measures
            designed to protect personal information. No method of transmission
            or storage is completely secure; we encourage strong device
            passcodes and keeping your account credentials private.
          </p>
        </Section>

        <Section id="rights" title="Your choices and rights">
          <p>
            Depending on where you live, you may have rights to access, correct,
            delete, or export your personal information, to object to or
            restrict certain processing, to withdraw consent where processing is
            consent-based, and to lodge a complaint with a supervisory authority.
            To exercise these rights, contact us at the email below. We may need
            to verify your request before responding.
          </p>
          <p>
            <span className="text-volt-black">California residents.</span> If the
            California Consumer Privacy Act (CCPA) applies, you have specific
            rights regarding personal information we collect. We do not sell or
            share personal information for cross-context behavioral advertising
            as those terms are defined under California law. You may request
            disclosure or deletion as provided by law.
          </p>
        </Section>

        <Section id="children" title="Children">
          <p>
            Volt Discipline is not directed at children under 13 (or the minimum
            age required in your region). We do not knowingly collect personal
            information from children. If you believe a child has provided us
            data, contact us and we will take steps to delete it.
          </p>
        </Section>

        <Section id="international" title="International transfers">
          <p>
            We may process and store information in countries other than where
            you live. Where required, we use appropriate safeguards (such as
            standard contractual clauses) for transfers of personal data
            subject to GDPR or similar laws.
          </p>
        </Section>

        <Section id="changes" title="Changes to this policy">
          <p>
            We may update this policy from time to time. We will post the
            revised version on this page and update the effective date. For
            material changes to how we use personal information, we will
            provide additional notice as appropriate (for example in-app or by
            email).
          </p>
        </Section>

        <Section id="contact" title="Contact">
          <p>
            Questions or requests about this policy or your data:{" "}
            <a
              href="mailto:support@voltdiscipline.com"
              className="text-hot-pink underline underline-offset-2"
            >
              support@voltdiscipline.com
            </a>
          </p>
          <p className="text-xs font-bold uppercase tracking-wider">
            Related:{" "}
            <Link
              href="/terms"
              className="text-hot-pink underline underline-offset-2"
            >
              Terms of use
            </Link>
          </p>
        </Section>
      </div>
    </div>
  );
}

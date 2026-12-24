import Link from "next/link";
import AuraShell from "../../components/aura/AuraShell";
import { auraBaseFromHost, auraHref } from "../../lib/auraBase";

const PILLARS = [
  {
    title: "Capture in two seconds",
    body: "A home-screen widget, a share-sheet target and a quick capture button. A thought becomes a recorded intention before the moment passes.",
  },
  {
    title: "Reminders that actually arrive",
    body: "Exact alarms, not best-effort scheduling. The alert opens over the lock screen with Done, snooze and move available in place.",
  },
  {
    title: "Yours, on your device",
    body: "Your planner is stored locally and encrypted with a key held in the platform keystore. No account is required to use Aura.",
  },
];

const HONESTY = [
  "No streaks that punish you for one missed evening.",
  "No points, coins or badges.",
  "No notification that only asks you to come back.",
  "No advertising, and no analytics or crash reporting in the app.",
];

export default function AuraHome({ base }: { base: string }) {
  return (
    <AuraShell
      title="Your intentions, kept"
      description="Aura is an offline-first planner that makes your intentions survive until you keep them. Capture in seconds, get reminders that arrive, and keep your data on your device."
      current="/"
      base={base}
    >
      <section className="aura-hero">
        <div className="aura-wrap py-20 sm:py-28">
          <span className="aura-chip">Offline first · private by default</span>
          <h1 className="mt-7 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
            The place your intentions survive until you keep them.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#e6d9f3]">
            AI has made doing things cheap. It has not made keeping a promise to
            yourself cheap. Aura is built for the two seconds when an intention
            forms, and the two seconds when it has to be returned.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              className="aura-button-primary"
              href="mailto:hi@adenleabiodun.com?subject=Aura%20early%20access"
            >
              Request early access
            </a>
            <Link className="aura-button-ghost" href={auraHref(base, "/privacy")}>
              Read the privacy policy
            </Link>
          </div>
          <p className="mt-6 text-sm text-[#c9b6e0]">
            Android first, with iOS to follow. No account needed to start.
          </p>
        </div>
      </section>

      <section className="aura-wrap -mt-10 pb-4">
        <div className="grid gap-4 sm:grid-cols-3">
          {PILLARS.map((pillar) => (
            <article key={pillar.title} className="aura-card p-6">
              <h2 className="text-base font-bold text-[#221039]">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#665a73]">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="aura-wrap py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#221039] sm:text-3xl">
              Built to be trusted, not to be addictive
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#665a73]">
              Aura counts days you closed a loop, and forgives one skipped day
              each week. It carries stale work forward a bounded number of times
              and then asks you what you want, instead of quietly rearranging
              your life.
            </p>
            <ul className="mt-6 space-y-3">
              {HONESTY.map((line) => (
                <li key={line} className="flex gap-3 text-sm text-[#3b2a4d]">
                  <span
                    aria-hidden
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#cc343d]"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="aura-card p-6">
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#665a73]">
              How your data is handled
            </h3>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-[#221039]">Stored locally</dt>
                <dd className="mt-1 text-[#665a73]">
                  Tasks, routines, appointments and notes live on your device,
                  encrypted at rest.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#221039]">
                  Sync is opt-in
                </dt>
                <dd className="mt-1 text-[#665a73]">
                  Signing in does not upload your planner. You enable sync
                  separately, and can turn it off again.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#221039]">
                  AI is a request, not a habit
                </dt>
                <dd className="mt-1 text-[#665a73]">
                  Text reaches a server only when you tap Ask AI on a specific
                  thought.
                </dd>
              </div>
            </dl>
            <Link
              href={auraHref(base, "/privacy")}
              className="mt-6 inline-flex text-sm font-semibold text-[#432078] hover:underline"
            >
              Read the full policy →
            </Link>
          </div>
        </div>
      </section>

      <section className="aura-wrap pb-8">
        <div className="aura-card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-[#221039]">
              Questions, or a data request?
            </h2>
            <p className="mt-1 text-sm text-[#665a73]">
              Write to hi@adenleabiodun.com and you will get a reply.
            </p>
          </div>
          <a
            className="aura-button-primary"
            href="mailto:hi@adenleabiodun.com"
          >
            Get in touch
          </a>
        </div>
      </section>
    </AuraShell>
  );
}

export async function getServerSideProps({
  req,
}: {
  req: { headers: { host?: string } };
}) {
  return { props: { base: auraBaseFromHost(req.headers.host) } };
}

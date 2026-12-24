import Link from "next/link";
import AuraShell from "../../components/aura/AuraShell";
import { auraBaseFromHost, auraHref } from "../../lib/auraBase";

const EFFECTIVE = "23 December 2026";

export default function AuraPrivacy({ base }: { base: string }) {
  return (
    <AuraShell
      title="Privacy policy"
      description="How Aura handles your data: local-first storage, optional sync, and AI requests only when you ask for them."
      current="/privacy"
      base={base}
    >
      <div className="aura-wrap max-w-3xl py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#665a73]">
          Privacy policy
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#221039] sm:text-4xl">
          Your planner stays on your device
        </h1>
        <p className="mt-4 text-sm text-[#665a73]">
          Effective {EFFECTIVE} · Applies to the Aura application and
          this website.
        </p>

        <div className="aura-rule my-8" />

        <div className="aura-prose">
          <p>
            Aura is an offline-first planner. It is designed so that the default
            path involves no account, no upload and no third-party tracking. This
            policy explains exactly what is stored, what leaves your device, and
            what does not.
          </p>

          <h2>1. Who is responsible</h2>
          <p>
            Aura is built and operated by Adenle Abiodun, an individual
            developer. For any privacy question or request, write to{" "}
            <a href="mailto:hi@adenleabiodun.com">hi@adenleabiodun.com</a>.
          </p>

          <h2>2. What is stored on your device</h2>
          <p>
            Your tasks, routines, appointments, saved thoughts, reflections and
            settings are written to a file inside the app&apos;s private storage.
            That file is encrypted, and the encryption key is held in the
            platform keystore (the Android Keystore on Android, the Keychain on iOS), not in the file itself.
          </p>
          <p>
            Because the key lives in the keystore, platform cloud backup is
            disabled for Aura. A restored copy of the encrypted file would be
            unreadable without the key, so Aura offers its own encrypted export
            and restore instead. You control that file and where it goes.
          </p>

          <h2>3. What leaves your device</h2>
          <p>
            Nothing leaves your device unless you take one of the actions below.
          </p>

          <h3>Optional Google sign-in and sync</h3>
          <p>
            Signing in with Google is optional and is not required to use Aura.
            Signing in does not upload your planner. Sync is a separate switch,
            labelled <strong>Review and enable sync</strong>, inside Sync &amp;
            recovery. When you enable it, your planner records are written to
            Google Cloud Firestore under your account so they can be restored on
            another device or after a wipe. When you turn sync off, Aura stops
            writing to Firestore.
          </p>

          <h3>Ask AI</h3>
          <p>
            When you tap <strong>Ask AI</strong> on a saved thought, the text of
            that thought is sent to a Cloud Function operated by the developer,
            which forwards it to a language model provider to produce a
            suggestion. The request is authenticated with Firebase App Check. The
            text of that one thought is the only content sent, and it is sent
            only when you tap the button.
          </p>

          <h3>Google Calendar</h3>
          <p>
            If you connect Google Calendar, Aura reads your events so it can show
            them alongside your day and detect overlaps. Aura requests read-only
            access. Calendar data is used on your device and is not stored on a
            server by Aura.
          </p>

          <h2>4. What Aura does not do</h2>
          <ul>
            <li>No advertising, and no advertising identifiers.</li>
            <li>
              No analytics or crash-reporting SDK is included in the application.
            </li>
            <li>No selling, renting or sharing of personal data.</li>
            <li>No background upload of your planner.</li>
            <li>
              No notification whose only purpose is to bring you back to the app.
            </li>
          </ul>

          <h2>5. This website</h2>
          <p>
            This site is a static marketing and legal page. It sets no cookies of
            its own and runs no advertising trackers. It is hosted on Vercel,
            which processes standard request logs such as IP address, user agent
            and timestamp for delivery and abuse prevention. Aggregate page views
            are measured with Vercel Analytics, which does not use cookies or
            build a profile of you.
          </p>

          <h2>6. How long data is kept</h2>
          <p>
            Data on your device stays until you delete it or uninstall the app.
            Data in Firestore stays until you delete it, and you can do that
            yourself from Sync &amp; recovery or by following the steps on the{" "}
            <Link href={auraHref(base, "/data-deletion")}>data deletion page</Link>.
          </p>

          <h2>7. Your rights</h2>
          <p>
            Depending on where you live, you may have the right to access,
            correct, export or delete your personal data, and to object to
            processing. Because Aura keeps your planner on your device, you can
            exercise most of these directly: export from the app, or delete the
            data and uninstall. For anything held in Firestore, use the{" "}
            <Link href={auraHref(base, "/data-deletion")}>data deletion page</Link> or email
            the address above and a request will be actioned within 30 days.
          </p>

          <h2>8. Children</h2>
          <p>
            Aura is not directed at children under 13, and the developer does not
            knowingly collect personal data from them.
          </p>

          <h2>9. Security</h2>
          <p>
            Planner data is encrypted at rest with a key held by the platform
            keystore. Network requests to the AI function are authenticated with
            Firebase App Check and served over HTTPS. No system is perfectly
            secure, but Aura is built so that a breach of a server holds as little
            of your content as possible.
          </p>

          <h2>10. Changes to this policy</h2>
          <p>
            If this policy changes materially, the effective date above will
            change and the difference will be described here. Continuing to use
            Aura after a change means you accept the updated policy.
          </p>

          <h2>11. Contact</h2>
          <p>
            <a href="mailto:hi@adenleabiodun.com">hi@adenleabiodun.com</a>
          </p>
        </div>
      </div>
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

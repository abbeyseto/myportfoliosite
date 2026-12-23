import Link from "next/link";
import AuraShell from "../../components/aura/AuraShell";
import { auraBaseFromHost, auraHref } from "../../lib/auraBase";

const EFFECTIVE = "23 December 2026";

export default function AuraTerms({ base }: { base: string }) {
  return (
    <AuraShell
      title="Terms of service"
      description="The terms that apply when you use the Aura application and this website."
      current="/terms"
      base={base}
    >
      <div className="aura-wrap max-w-3xl py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#665a73]">
          Terms of service
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#221039] sm:text-4xl">
          The agreement between you and Aura
        </h1>
        <p className="mt-4 text-sm text-[#665a73]">
          Effective {EFFECTIVE} · Applies to the Aura Android application and this
          website.
        </p>

        <div className="aura-rule my-8" />

        <div className="aura-prose">
          <p>
            These terms are an agreement between you and Adenle Abiodun, the
            individual developer of Aura. By installing or using Aura, you accept
            them. If you do not accept them, please do not use the app.
          </p>

          <h2>1. What Aura is</h2>
          <p>
            Aura is a personal planning application for Android. It records tasks,
            routines, appointments and notes, reminds you about them, and can
            optionally sync them to your own Google account. It is a tool for
            organising your own intentions. It is not a medical device, a
            prescribing system, or a substitute for professional advice.
          </p>

          <h2>2. Your licence</h2>
          <p>
            You are granted a personal, non-exclusive, non-transferable,
            revocable licence to use Aura on devices you control. You may not
            resell, sublicense, or redistribute the application, or attempt to
            extract its source code except where that restriction is prohibited
            by law.
          </p>

          <h2>3. Your content stays yours</h2>
          <p>
            You own everything you put into Aura. The developer claims no
            ownership over your tasks, routines, notes or reflections, and does
            not access them except where you explicitly ask for a feature that
            requires it, such as Ask AI or sync.
          </p>

          <h2>4. Reminders are not guaranteed</h2>
          <p>
            Aura schedules reminders using Android exact alarms and, where you
            grant it, full-screen alerts. Delivery still depends on your device:
            battery optimisation, manufacturer restrictions, Do Not Disturb, and
            revoked permissions can all delay or suppress a reminder. Do not rely
            on Aura as the only safeguard for anything critical, including
            medication, appointments with legal consequences, or safety matters.
          </p>

          <h2>5. Acceptable use</h2>
          <ul>
            <li>Do not use Aura to break the law.</li>
            <li>
              Do not attempt to disrupt, reverse engineer or overload the AI
              function or any other service Aura depends on.
            </li>
            <li>
              Do not use Aura to store content you have no right to hold, or to
              harm another person.
            </li>
          </ul>

          <h2>6. Third-party services</h2>
          <p>
            Aura can connect to services operated by others, including Google
            Sign-In, Google Cloud Firestore, Google Calendar and a language model
            provider reached through the developer&apos;s Cloud Function. Your use
            of those services is governed by their own terms. Aura is not
            responsible for their availability or their conduct.
          </p>

          <h2>7. Availability and changes</h2>
          <p>
            Aura is provided as-is and may change. Features can be added, altered
            or removed. The developer may stop distributing the app, or stop
            operating the AI function, at any time. Because your planner is stored
            on your device and can be exported, ending the service does not take
            your data with it.
          </p>

          <h2>8. No warranty</h2>
          <p>
            To the fullest extent permitted by law, Aura is provided without
            warranties of any kind, express or implied, including fitness for a
            particular purpose, accuracy, and uninterrupted or error-free
            operation.
          </p>

          <h2>9. Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, the developer is not liable
            for indirect, incidental, special or consequential damages, or for
            lost data, lost profits, or missed appointments or obligations arising
            from your use of Aura. Where liability cannot be excluded, it is
            limited to the amount you paid for the app, which is currently zero.
          </p>

          <h2>10. Termination</h2>
          <p>
            You may stop using Aura at any time by uninstalling it. The licence
            ends automatically if you breach these terms. Sections 3, 8, 9 and 11
            survive termination.
          </p>

          <h2>11. Governing law</h2>
          <p>
            These terms are governed by the laws of the Federal Republic of
            Nigeria, without regard to conflict-of-law rules. Nothing here removes
            a right you have under mandatory consumer law where you live.
          </p>

          <h2>12. Contact</h2>
          <p>
            <a href="mailto:adenleabbey@gmail.com">adenleabbey@gmail.com</a>
          </p>
          <p>
            See also the <Link href={auraHref(base, "/privacy")}>privacy policy</Link> and the{" "}
            <Link href={auraHref(base, "/data-deletion")}>data deletion page</Link>.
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

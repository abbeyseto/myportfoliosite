import Link from "next/link";
import AuraShell from "../../components/aura/AuraShell";
import { auraBaseFromHost, auraHref } from "../../lib/auraBase";

const STEPS = [
  {
    title: "Delete everything, in the app",
    body: "Open Aura, go to You → Sync & recovery, and turn sync off. Then use the delete option for your planner data. This removes the local encrypted file and the records held in Firestore for your account.",
  },
  {
    title: "Or delete only the synced copy",
    body: "If you want to keep using Aura on this device but remove the cloud copy, turn sync off in Sync & recovery. Aura stops writing to Firestore, and you can then ask for the stored records to be removed using the email below.",
  },
  {
    title: "Or uninstall",
    body: "Uninstalling Aura removes the app and its local data from that device. It does not by itself remove records already written to Firestore, so turn sync off first if you want both gone.",
  },
  {
    title: "Ask by email",
    body: "Write to adenleabbey@gmail.com from the Google account you signed in with, with the subject “Aura data deletion”. The request is actioned within 30 days, and you will get a confirmation when it is done.",
  },
];

export default function AuraDataDeletion({ base }: { base: string }) {
  return (
    <AuraShell
      title="Delete your data"
      description="How to delete your Aura planner data, locally and from sync, and how to request deletion by email."
      current="/data-deletion"
      base={base}
    >
      <div className="aura-wrap max-w-3xl py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#665a73]">
          Data deletion
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#221039] sm:text-4xl">
          Deleting your Aura data
        </h1>
        <p className="mt-4 text-sm text-[#665a73]">
          Aura keeps your planner on your device by default, so in most cases you
          can delete it yourself without asking anyone.
        </p>

        <div className="aura-rule my-8" />

        <div className="space-y-4">
          {STEPS.map((step, index) => (
            <article key={step.title} className="aura-card p-6">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f4eff9] text-sm font-bold text-[#432078]"
                >
                  {index + 1}
                </span>
                <div>
                  <h2 className="text-base font-bold text-[#221039]">
                    {step.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#665a73]">
                    {step.body}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="aura-prose mt-10">
          <h2>What is deleted</h2>
          <ul>
            <li>
              <strong>Local planner file</strong> — tasks, routines,
              appointments, saved thoughts, reflections and settings.
            </li>
            <li>
              <strong>Encryption key</strong> — removed from the platform keystore
              when the app data is cleared or the app is uninstalled.
            </li>
            <li>
              <strong>Synced records</strong> — the planner documents written to
              Firestore under your Google account, once sync is turned off and the
              deletion is actioned.
            </li>
          </ul>

          <h2>What is not kept</h2>
          <p>
            Aura includes no analytics or crash-reporting service, so there is no
            behavioural profile to delete. Text sent through Ask AI is used to
            produce that one suggestion and is not retained by Aura as a stored
            history.
          </p>

          <h2>Need help?</h2>
          <p>
            Email <a href="mailto:adenleabbey@gmail.com">adenleabbey@gmail.com</a>{" "}
            and you will get a reply. See also the{" "}
            <Link href={auraHref(base, "/privacy")}>privacy policy</Link>.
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

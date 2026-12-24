import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import SectionFrame from "./SectionFrame";
import SectionHeading from "./SectionHeading";

const KEYWORDS = [
  "Offline first",
  "Exact alarms",
  "Encrypted at rest",
  "Opt-in sync",
];

const FACTS = [
  { value: "Cross-platform", label: "Android first, iOS next" },
  { value: "Local", label: "Planner storage" },
  { value: "Opt-in", label: "Cloud sync" },
];

export default function AuraSection() {
  return (
    <SectionFrame id="aura">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow="Product"
          index="08"
          title="Aura, the planner I built because the existing ones nag."
          description="An offline-first planner, Android first with iOS to follow. Capture in two seconds, get reminders that actually arrive, and keep the data on the device unless you choose to sync it."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="theme-dark-surface rounded-[2rem] border border-[#6f9f98]/20 bg-[#081112]/90 p-5 shadow-[0_0_60px_rgba(111,159,152,0.08)]"
        >
          <div className="rounded-[1.5rem] border border-white/10 bg-black/25 p-5">
            <div className="flex items-center gap-3">
              <Image
                src="/aura-logo.png"
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 object-contain"
              />
              <p className="text-[0.58rem] uppercase tracking-[0.4em] text-stone-500">
                Shipped product
              </p>
            </div>
            <p className="mt-3 text-sm leading-7 text-stone-300">
              Built end to end: the encrypted local store, the exact-alarm
              reminder pipeline with a locked-screen alert, the routine courses
              with their calendar history, and the optional Firestore sync. The
              privacy policy and terms are live on the Aura subdomain.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {KEYWORDS.map((keyword) => (
              <span
                key={keyword}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[0.62rem] uppercase tracking-[0.28em] text-stone-300"
              >
                {keyword}
              </span>
            ))}
          </div>

          <dl className="mt-5 grid grid-cols-3 gap-3">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm font-semibold text-stone-200">
                  {fact.value}
                </dt>
                <dd className="mt-1 text-[0.58rem] uppercase tracking-[0.2em] text-stone-500">
                  {fact.label}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/aura"
              className="rounded-full border border-white/15 px-4 py-2 text-[0.68rem] uppercase tracking-[0.32em] text-stone-200 transition hover:border-[#6f9f98]/80 hover:text-white"
            >
              Visit Aura
            </Link>
            <Link
              href="/aura/privacy"
              className="rounded-full border border-white/15 px-4 py-2 text-[0.68rem] uppercase tracking-[0.32em] text-stone-200 transition hover:border-[#6f9f98]/80 hover:text-white"
            >
              Privacy
            </Link>
          </div>
        </motion.div>
      </div>
    </SectionFrame>
  );
}

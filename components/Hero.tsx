import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import type { PageInfo, WhatIDo } from "../typings";
import { urlFor } from "../sanity";
import { CONTACT_EMAIL } from "../lib/contact";

type Props = {
  pageInfo: PageInfo;
  whatIDo: WhatIDo[];
};

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Modelomics", href: "/modelomics" },
];

export default function Hero({ pageInfo, whatIDo }: Readonly<Props>) {
  const portraitUrl = pageInfo.heroImage
    ? urlFor(pageInfo.heroImage)
        .width(1200)
        .height(1500)
        .fit("crop")
        .quality(90)
        .auto("format")
        .url()
    : "";
  const spotlight = whatIDo.slice(0, 3).map((item) => item.title);

  return (
    <section className="pf-hero">
      <div className="pf-hero-inner">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
        >
          <p className="pf-eyebrow">{pageInfo.role}</p>

          <h1 className="pf-display">
            I build product systems that hold up under <em>real use</em>.
          </h1>

          <p className="pf-lede">
            I design and ship the systems teams actually run on: the data model,
            the interfaces, the AI layer and the operational edges around them.
            Most of my work sits where a product has outgrown its first
            architecture and has to keep serving users while it changes.
          </p>

          <dl className="pf-metrics">
            {(pageInfo.metrics && pageInfo.metrics.length > 0
              ? pageInfo.metrics
              : [
                  { value: "End to end", label: "Discovery to production" },
                  { value: "AI + platform", label: "Systems, not prototypes" },
                  { value: "Ships", label: "Aura, live on Android first" },
                ]
            ).map((metric) => (
              <div key={metric.label}>
                <dt>{metric.value}</dt>
                <dd>{metric.label}</dd>
              </div>
            ))}
          </dl>

          <div className="pf-actions">
            <Link href="#projects" className="pf-btn pf-btn-solid">
              See the work
            </Link>
            <Link href="/aura" className="pf-btn pf-btn-line">
              Aura, my product
            </Link>
            <Link href="#contact" className="pf-btn pf-btn-line">
              Get in touch
            </Link>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.12 }}
          className="pf-portrait"
        >
          <div className="pf-portrait-frame">
            {portraitUrl ? (
              <Image
                src={portraitUrl}
                alt={`${pageInfo.name} portrait`}
                fill
                sizes="(max-width: 900px) 100vw, 30vw"
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
                <span
                  aria-hidden
                  className="flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white/5 text-2xl font-semibold tracking-tight text-white/80"
                >
                  {pageInfo.name
                    .split(" ")
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("")}
                </span>
                <span className="text-sm font-medium text-white/70">
                  {pageInfo.name}
                </span>
                <span className="text-[0.6rem] uppercase tracking-[0.32em] text-white/35">
                  {pageInfo.role}
                </span>
              </div>
            )}
          </div>

          <dl className="pf-portrait-meta">
            <div>
              <dt>Working</dt>
              <dd>Remote, worldwide</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Product systems · AI</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>{CONTACT_EMAIL}</dd>
            </div>
          </dl>
        </motion.aside>
      </div>

      <div className="pf-strip">
        <div className="pf-strip-inner">
          {spotlight.length > 0 ? (
            spotlight.map((title) => (
              <span key={title} className="pf-strip-item">
                <strong>{title}</strong>
              </span>
            ))
          ) : (
            <span className="pf-strip-item">
              <strong>Product systems</strong>
            </span>
          )}
          <span className="pf-strip-item">
            Currently building <strong>Aura</strong>
          </span>
          <span className="pf-strip-item">
            <strong>Open</strong> to product engineering work
          </span>
        </div>
      </div>
    </section>
  );
}

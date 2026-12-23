import Head from "next/head";
import Link from "next/link";
import type { ReactNode } from "react";

const NAV = [
  { href: "/aura", label: "Overview" },
  { href: "/aura/privacy", label: "Privacy" },
  { href: "/aura/terms", label: "Terms" },
  { href: "/aura/data-deletion", label: "Delete data" },
];

type Props = {
  title: string;
  description: string;
  current?: string;
  children: ReactNode;
};

export default function AuraShell({
  title,
  description,
  current,
  children,
}: Props) {
  return (
    <div className="aura-shell min-h-screen">
      <Head>
        <title>{`${title} · Aura`}</title>
        <meta name="description" content={description} />
        <meta name="theme-color" content="#221039" />
        <link rel="icon" href="/favicon-32x32.png" sizes="32x32" />
        <meta property="og:title" content={`${title} · Aura`} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
      </Head>

      <header className="sticky top-0 z-40 border-b border-[#e4dcee] bg-[#faf8fc]/90 backdrop-blur">
        <div className="aura-wrap flex h-16 items-center justify-between gap-4">
          <Link href="/aura" className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#432078] text-sm font-bold text-white"
            >
              A
            </span>
            <span className="text-[1.05rem] font-bold tracking-tight text-[#221039]">
              Aura
            </span>
          </Link>

          <nav className="flex items-center gap-1 overflow-x-auto">
            {NAV.map((item) => {
              const active = current === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition ${
                    active
                      ? "bg-[#432078] font-semibold text-white"
                      : "text-[#665a73] hover:bg-[#f4eff9] hover:text-[#221039]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="mt-24 border-t border-[#e4dcee] bg-[#f4eff9]">
        <div className="aura-wrap flex flex-col gap-6 py-12 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="text-base font-bold text-[#221039]">Aura</p>
            <p className="mt-2 text-sm leading-relaxed text-[#665a73]">
              The place your intentions survive until you keep them. Offline
              first, private by default, built by Adenle Abiodun.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <Link href="/aura/privacy" className="text-[#432078] hover:underline">
              Privacy policy
            </Link>
            <Link href="/aura/terms" className="text-[#432078] hover:underline">
              Terms of service
            </Link>
            <Link
              href="/aura/data-deletion"
              className="text-[#432078] hover:underline"
            >
              Delete your data
            </Link>
            <a
              href="mailto:adenleabbey@gmail.com"
              className="text-[#432078] hover:underline"
            >
              adenleabbey@gmail.com
            </a>
          </div>
        </div>
        <div className="aura-wrap pb-10 text-xs text-[#665a73]">
          © {new Date().getFullYear()} Adenle Abiodun. Aura is an independent
          product and is not affiliated with Google.
        </div>
      </footer>
    </div>
  );
}

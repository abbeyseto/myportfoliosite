import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

const NAV = [
  { path: "/", label: "Overview" },
  { path: "/privacy", label: "Privacy" },
  { path: "/terms", label: "Terms" },
  { path: "/data-deletion", label: "Delete data" },
];

const AURA_HOSTS = new Set(["aura.adenleabiodun.com", "aura.localhost"]);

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
  // On the Aura subdomain the middleware rewrites /privacy to /aura/privacy, so
  // links must drop the prefix or the URL bar would show /aura/privacy. On the
  // apex the prefix is required. Server render assumes the apex form and the
  // client corrects it after mount, which keeps hydration stable.
  const [base, setBase] = useState("/aura");

  useEffect(() => {
    if (AURA_HOSTS.has(window.location.hostname.toLowerCase())) setBase("");
  }, []);

  const href = (path: string) => (path === "/" ? base || "/" : `${base}${path}`);

  return (
    <div className="aura-shell min-h-screen">
      <Head>
        <title>{`${title} · Aura`}</title>
        <meta name="description" content={description} />
        <meta name="theme-color" content="#221039" />
        <link rel="icon" href="/aura-icon.png" sizes="any" />
        <link rel="apple-touch-icon" href="/aura-icon.png" />
        <meta property="og:title" content={`${title} · Aura`} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/aura-icon.png" />
      </Head>

      <header className="sticky top-0 z-40 border-b border-[#e4dcee] bg-[#faf8fc]/90 backdrop-blur">
        <div className="aura-wrap flex h-16 items-center justify-between gap-4">
          <Link href={href("/")} className="flex items-center gap-2.5">
            <Image
              src="/aura-logo.png"
              alt="Aura"
              width={34}
              height={34}
              className="h-[34px] w-[34px] object-contain"
              priority
            />
            <span className="text-[1.05rem] font-bold tracking-tight text-[#221039]">
              Aura
            </span>
          </Link>

          <nav className="flex items-center gap-1 overflow-x-auto">
            {NAV.map((item) => {
              const active = current === item.path;
              return (
                <Link
                  key={item.path}
                  href={href(item.path)}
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
            <div className="flex items-center gap-2.5">
              <Image
                src="/aura-logo.png"
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 object-contain"
              />
              <p className="text-base font-bold text-[#221039]">Aura</p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#665a73]">
              The place your intentions survive until you keep them. Offline
              first, private by default, built by Adenle Abiodun.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <Link href={href("/privacy")} className="text-[#432078] hover:underline">
              Privacy policy
            </Link>
            <Link href={href("/terms")} className="text-[#432078] hover:underline">
              Terms of service
            </Link>
            <Link
              href={href("/data-deletion")}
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

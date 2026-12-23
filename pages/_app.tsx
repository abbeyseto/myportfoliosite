import { Analytics } from "@vercel/analytics/react";
import Head from "next/head";
import "../styles/globals.css";
import "../styles/aura.css";
import "../styles/portfolio.css";
import type { AppProps } from "next/app";
import { ThemeProvider } from "../components/ThemeProvider";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider>
      <Head>
        <link rel="icon" href="/logo.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/logo.svg" />
      </Head>
      <Component {...pageProps} />
      <Analytics />
    </ThemeProvider>
  );
}

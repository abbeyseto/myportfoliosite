import { Analytics } from "@vercel/analytics/react";
import "../styles/globals.css";
import "../styles/aura.css";
import "../styles/portfolio.css";
import type { AppProps } from "next/app";
import { ThemeProvider } from "../components/ThemeProvider";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider>
      <Component {...pageProps} />
      <Analytics />
    </ThemeProvider>
  );
}

import Head from "next/head";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import WorkExperience from "../components/WorkExperience";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Insights from "../components/Insights";
import ContactMe from "../components/ContactMe";
import InfiniteScrollLogos from "../components/ScrollingLogo";
import ModelomicsSection from "../components/Modelomics";
import AuraSection from "../components/Aura";
import PortfolioRail from "../components/PortfolioRail";
import BackToTop from "../components/BackToTop";
import { fetchHomeContent } from "../lib/cms";
import type { HomeContent } from "../data/fallbackHome";

type Props = {
  content: HomeContent;
};

export const getStaticProps: GetStaticProps<Props> = async () => {
  const content = await fetchHomeContent();

  return {
    props: {
      content,
    },
    revalidate: 60,
  };
};

export default function Home({
  content,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const testimonials = content.testimonials ?? [];
  const writings = content.writings ?? [];

  return (
    <main id="top" className="pf-root theme-shell">
      <Head>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <title>{"Abiodun's Portfolio"}</title>
        <meta
          name="description"
          content="A refined portfolio for Abiodun, featuring product systems work, experience, projects, skills, and Modelomics."
        />
      </Head>

      <Header socials={content.socials} />

      <Hero pageInfo={content.pageInfo} whatIDo={content.whatIDo} />

      <div className="pf-shell">
        <PortfolioRail />

        <div>
          <About pageInfo={content.pageInfo} />
          <ModelomicsSection modelomics={content.modelomics} />
          <AuraSection />
          <WorkExperience experiences={content.experiences} />
          <Skills skills={content.skills} />
          <Projects projects={content.projects} />
          <Insights testimonials={testimonials} writings={writings} />
          <InfiniteScrollLogos companies={content.companies} />
          <ContactMe pageInfo={content.pageInfo} />
        </div>
      </div>

      <BackToTop />
    </main>
  );
}

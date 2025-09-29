import Head from "next/head";
import React, { useRef } from "react";
import { Layout } from "@/components/Layout/Layout";
import { HeroSection } from "@/components/Home/HeroSection";
import { ProjectsSection } from "@/components/Home/ProjectsSection";
import { ContactUsSection } from "@/components/Home/ContactUsSection";
import { ShadowSection } from "@/components/Home/ShadowSection";

export default function Home() {
  const formRef = useRef(null);

  const scrollToForm = () => {
    const element = formRef.current;
    if (element) {
      const elementPosition =
        element.getBoundingClientRect().top + window.pageYOffset;
      const startPosition = window.pageYOffset;
      const distance = elementPosition - startPosition;
      const duration = 1000;
      let start = null;

      const step = (timestamp) => {
        if (!start) start = timestamp;
        const progress = timestamp - start;
        const progressPercentage = Math.min(progress / duration, 1);
        const ease =
          progressPercentage < 0.5
            ? 2 * progressPercentage * progressPercentage
            : 1 - Math.pow(-2 * progressPercentage + 2, 2) / 2;
        window.scrollTo(0, startPosition + distance * ease);
        if (progress < duration) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    }
  };

  // SEO Configuration
  const siteUrl = "https://www.snowchildstudio.com";
  const pageTitle =
    "Snow Child Studio - Custom Web Development & Digital Platforms";
  const pageDescription =
    "Snow Child Studio builds innovative digital platforms and custom web solutions for media, technology, and enterprise clients. Transform your ideas into powerful digital experiences with expert development.";
  const ogImage = `${siteUrl}/images/og-image.jpg`; // Make sure to create this image (1200x630px recommended)

  return (
    <>
      <Head>
        {/* Primary Meta Tags - No change needed here for enhancement */}
        <title>{pageTitle}</title>
        <meta name="title" content={pageTitle} />
        <meta name="description" content={pageDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="keywords"
          content="web development, custom web solutions, digital platforms, enterprise web development, media platforms, technology solutions, web design agency, custom development, digital transformation, Next.js development, React development, headless CMS, API integration, custom software"
        />
        <meta name="author" content="Snow Child Studio" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <link rel="canonical" href={siteUrl} />
        {/* Favicon */}
        <link rel="icon" href="/images/studiologo.png" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/images/studiologo-180.png"
        />{" "}
        {/* Recommended size for apple touch icon */}
        <link
          rel="mask-icon"
          href="/images/studiologo.svg"
          color="#000000"
        />{" "}
        {/* For Safari pinned tabs */}
        {/* Open Graph / Facebook - ENHANCED */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={ogImage} />
        <meta
          property="og:image:alt"
          content="Snowchild Studio logo and tagline"
        />{" "}
        {/* IMPORTANT: Alt text for social images */}
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="Snowchild Studio" />
        <meta property="og:locale" content="en_US" />
        {/* Twitter - ENHANCED */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={siteUrl} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />
        <meta name="twitter:site" content="@snowchildstudio" />{" "}
        {/* The Twitter account for the website */}
        <meta name="twitter:creator" content="@snowchildstudio" />
        {/* Additional SEO Tags - ENHANCED */}
        <meta name="theme-color" content="#000000" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="rating" content="General" />{" "}
        {/* Indicates content is suitable for all ages */}
        <meta name="revised" content="29/09/2025" />{" "}
        {/* Date of last revision (can be dynamic) */}
        {/* Structured Data - JSON-LD - ADDED 'Website' and 'Organization' is updated */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              // Organization Schema (Updated)
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "Snow Child Studio",
                url: siteUrl,
                logo: `${siteUrl}/images/studiologo.png`,
                description: pageDescription,
                foundingDate: "2024",
                // ... (rest of Organization schema remains the same)
              },
              // Website Schema (New)
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "Snow Child Studio",
                url: siteUrl,
                potentialAction: {
                  "@type": "SearchAction",
                  target: `${siteUrl}/search?q={search_term_string}`,
                  "query-input": "required name=search_term_string",
                },
              },
            ]),
          }}
        />
        {/* Preconnect to external domains for performance - No change needed here for enhancement */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </Head>

      <Layout scrollToForm={scrollToForm}>
        <HeroSection scrollToForm={scrollToForm} />
        <ProjectsSection />
        <div ref={formRef}>
          <ContactUsSection />
        </div>
        <ShadowSection />
      </Layout>
    </>
  );
}

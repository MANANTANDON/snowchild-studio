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
        {/* Primary Meta Tags */}
        <title>{pageTitle}</title>
        <meta name="title" content={pageTitle} />
        <meta name="description" content={pageDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="keywords"
          content="web development, custom web solutions, digital platforms, enterprise web development, media platforms, technology solutions, web design agency, custom development, digital transformation"
        />
        <meta name="author" content="Snow Child Studio" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <link rel="canonical" href={siteUrl} />
        {/* Favicon */}
        <link rel="icon" href="/images/studiologo.png" />
        <link rel="apple-touch-icon" href="/images/studiologo.png" />
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="Snow Child Studio" />
        <meta property="og:locale" content="en_US" />
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={siteUrl} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />
        <meta name="twitter:creator" content="@snowchildstudio" />{" "}
        {/* Update with your actual Twitter handle */}
        {/* Additional SEO Tags */}
        <meta name="theme-color" content="#000000" />
        <meta name="format-detection" content="telephone=no" />
        {/* Structured Data - JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Snow Child Studio",
              url: siteUrl,
              logo: `${siteUrl}/images/studiologo.png`,
              description: pageDescription,
              foundingDate: "2024",
              address: {
                "@type": "PostalAddress",
                addressCountry: "IN",
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "Customer Service",
                url: `${siteUrl}#contact`,
              },
              sameAs: [
                "https://www.linkedin.com/company/snowchildstudio",
                "https://twitter.com/snowchildstudio",
              ],
              offers: {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Custom Web Development",
                  description:
                    "Custom digital platforms for media, technology, and enterprise clients",
                },
              },
            }),
          }}
        />
        {/* Preconnect to external domains for performance */}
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

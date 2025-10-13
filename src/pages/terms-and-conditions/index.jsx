"use client";

import React from "react";
import Head from "next/head";
import {
  Container,
  Typography,
  Box,
  Paper,
  Card,
  CardContent,
  Divider,
} from "@mui/material";
import { Layout } from "@/components/Layout/Layout";

const TermsAndConditions = () => {
  // SEO Configuration
  const siteUrl = "https://snowchildstudio.com";
  const pageUrl = `${siteUrl}/terms-and-conditions`;
  const pageTitle = "Terms & Conditions - Snow Child Studio";
  const pageDescription =
    "Read Snow Child Studio's terms and conditions for our web development services. Learn about our policies, ownership rights, and service agreements.";
  const ogImage = `${siteUrl}/logo.png`;

  // Structured Data
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}/#webpage`,
    url: pageUrl,
    name: pageTitle,
    description: pageDescription,
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    about: {
      "@id": `${siteUrl}/#organization`,
    },
    breadcrumb: {
      "@id": `${pageUrl}/#breadcrumb`,
    },
    datePublished: "2025-01-01",
    dateModified: "2025-01-01",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}/#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Terms & Conditions",
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      <Head>
        {/* Primary Meta Tags */}
        <title>{pageTitle}</title>
        <meta name="title" content={pageTitle} />
        <meta name="description" content={pageDescription} />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5"
        />
        <meta
          name="keywords"
          content="terms and conditions, terms of service, Snow Child Studio policies, web development terms, service agreement, legal terms"
        />
        <meta name="author" content="Snow Child Studio" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <link rel="canonical" href={pageUrl} />

        {/* Favicon */}
        <link rel="icon" type="image/x-icon" href="/logo.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/logo.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/logo.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/logo.png" />
        <link rel="mask-icon" href="/logo.png" color="#000000" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:site_name" content="Snow Child Studio" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:secure_url" content={ogImage} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Snow Child Studio Terms & Conditions"
        />
        <meta property="og:locale" content="en_US" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={pageUrl} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />
        <meta
          name="twitter:image:alt"
          content="Snow Child Studio Terms & Conditions"
        />

        {/* Additional Meta Tags */}
        <meta name="theme-color" content="#000000" />
        <meta name="format-detection" content="telephone=no" />

        {/* Structured Data - JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webPageSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />

        {/* Preconnect for Performance */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </Head>

      <Layout>
        <Container maxWidth="md" sx={{ mb: 5 }}>
          {/* Header */}
          <Card
            elevation={0}
            sx={{
              mb: 4,
              borderRadius: "12px",
              boxShadow: "none",
            }}
          >
            <CardContent sx={{ p: 2, textAlign: "center" }}>
              <Typography
                variant="h2"
                className="sf-pro-display-bold"
                sx={{
                  fontSize: { xs: "2rem", md: "3rem" },
                  mb: 2,
                }}
              >
                Terms & Conditions
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#666", fontSize: "0.9rem" }}
              >
                Last Updated: January 2025
              </Typography>
            </CardContent>
          </Card>

          {/* Main Content */}
          <Paper
            elevation={0}
            sx={{
              borderRadius: "12px",
              background: "#FFFFFF",
              p: 4,
              boxShadow: "none",
            }}
          >
            <Typography
              variant="h5"
              className="sf-pro-display-semibold"
              sx={{ mb: 3, color: "#1a1a1a" }}
            >
              Welcome to Snowchild Studio
            </Typography>

            <Typography
              className="sf-pro-display-regular"
              sx={{ mb: 4, lineHeight: 1.7, color: "#555" }}
            >
              By using our website and services, you agree to these terms.
              Simple and straightforward.
            </Typography>

            <Divider sx={{ my: 3 }} />

            {/* Services */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h6"
                className="sf-pro-display-medium"
                sx={{ mb: 2, color: "#1a1a1a" }}
              >
                Our Services
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#555", lineHeight: 1.6 }}
              >
                We build custom websites and digital platforms. We provide
                demos, consultations, and technical support for your projects.
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Your Responsibilities */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h6"
                className="sf-pro-display-medium"
                sx={{ mb: 2, color: "#1a1a1a" }}
              >
                Your Part
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#555", lineHeight: 1.6 }}
              >
                Provide us with accurate information, respond to our requests
                promptly, and make payments on time. Don't share illegal
                content.
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Ownership */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h6"
                className="sf-pro-display-medium"
                sx={{ mb: 2, color: "#1a1a1a" }}
              >
                Ownership
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#555", lineHeight: 1.6 }}
              >
                Once you pay in full, the work is yours. We keep the right to
                showcase your project in our portfolio (unless you ask us not
                to).
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Privacy */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h6"
                className="sf-pro-display-medium"
                sx={{ mb: 2, color: "#1a1a1a" }}
              >
                Privacy
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#555", lineHeight: 1.6 }}
              >
                We respect your privacy and won't share your information with
                others without your permission.
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Liability */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h6"
                className="sf-pro-display-medium"
                sx={{ mb: 2, color: "#1a1a1a" }}
              >
                Limitations
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#555", lineHeight: 1.6 }}
              >
                Our liability is limited to what you paid us. We're not
                responsible for indirect damages or issues beyond our control.
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Contact */}
            <Box
              sx={{
                background:
                  "linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))",
                p: 3,
                borderRadius: 3,
                textAlign: "center",
              }}
            >
              <Typography
                variant="h6"
                className="sf-pro-display-medium"
                sx={{ mb: 1, color: "#1a1a1a" }}
              >
                Questions?
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#555" }}
              >
                Visit{" "}
                <strong>
                  <a href="/">snowchildstudio.com</a>
                </strong>{" "}
                or email us at{" "}
                <strong>
                  <a href="mailto:studiosnowchild@gmail.com">
                    studiosnowchild@gmail.com
                  </a>
                </strong>
              </Typography>
            </Box>
          </Paper>
        </Container>
      </Layout>
    </>
  );
};

export default TermsAndConditions;

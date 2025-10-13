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

const PrivacyPolicy = () => {
  // SEO Configuration
  const siteUrl = "https://snowchildstudio.com";
  const pageUrl = `${siteUrl}/privacy-policy`;
  const pageTitle = "Privacy Policy - Snow Child Studio";
  const pageDescription =
    "Learn how Snow Child Studio collects, uses, and protects your personal information. Read our privacy policy for web development services and data protection practices.";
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
        name: "Privacy Policy",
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
          content="privacy policy, data protection, Snow Child Studio privacy, personal information, data security, GDPR, privacy practices"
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
          content="Snow Child Studio Privacy Policy"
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
          content="Snow Child Studio Privacy Policy"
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
                Privacy Policy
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
              Your Privacy Matters
            </Typography>

            <Typography
              className="sf-pro-display-regular"
              sx={{ mb: 4, lineHeight: 1.7, color: "#555" }}
            >
              At Snowchild Studio, we respect your privacy and are committed to
              protecting your personal information. This policy explains how we
              collect, use, and safeguard your data.
            </Typography>

            <Divider sx={{ my: 3 }} />

            {/* Information We Collect */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h6"
                className="sf-pro-display-medium"
                sx={{ mb: 2, color: "#1a1a1a" }}
              >
                Information We Collect
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#555", lineHeight: 1.6, mb: 2 }}
              >
                When you use our services, book a call, or request a demo, we
                may collect:
              </Typography>
              <Typography
                component="div"
                className="sf-pro-display-regular"
                sx={{ color: "#555", lineHeight: 1.6, pl: 2 }}
              >
                • Contact information (name, email, phone number)
                <br />
                • Business details and project requirements
                <br />
                • Communication preferences and feedback
                <br />• Technical data (IP address, browser type, device
                information)
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* How We Use Your Information */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h6"
                className="sf-pro-display-medium"
                sx={{ mb: 2, color: "#1a1a1a" }}
              >
                How We Use Your Information
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#555", lineHeight: 1.6 }}
              >
                We use your information to provide our services, respond to your
                inquiries, schedule consultations, deliver custom demos, improve
                our platforms, and communicate updates about your projects. We
                only use your data for legitimate business purposes related to
                building and delivering your digital solutions.
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Information Sharing */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h6"
                className="sf-pro-display-medium"
                sx={{ mb: 2, color: "#1a1a1a" }}
              >
                Information Sharing
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#555", lineHeight: 1.6 }}
              >
                We don't sell your personal information. We may share your data
                with trusted service providers who help us operate our business
                (hosting, analytics, communication tools), but only when
                necessary and under strict confidentiality agreements. We may
                also disclose information if required by law.
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Data Security */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h6"
                className="sf-pro-display-medium"
                sx={{ mb: 2, color: "#1a1a1a" }}
              >
                Data Security
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#555", lineHeight: 1.6 }}
              >
                We implement industry-standard security measures to protect your
                information from unauthorized access, alteration, or disclosure.
                However, no internet transmission is completely secure, so we
                cannot guarantee absolute security.
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Cookies */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h6"
                className="sf-pro-display-medium"
                sx={{ mb: 2, color: "#1a1a1a" }}
              >
                Cookies and Tracking
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#555", lineHeight: 1.6 }}
              >
                We use cookies and similar technologies to enhance your browsing
                experience, analyze site traffic, and understand user behavior.
                You can control cookie preferences through your browser
                settings.
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Your Rights */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h6"
                className="sf-pro-display-medium"
                sx={{ mb: 2, color: "#1a1a1a" }}
              >
                Your Rights
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#555", lineHeight: 1.6 }}
              >
                You have the right to access, update, or delete your personal
                information. You can also opt out of marketing communications at
                any time. Contact us to exercise these rights or if you have any
                privacy concerns.
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Third-Party Links */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h6"
                className="sf-pro-display-medium"
                sx={{ mb: 2, color: "#1a1a1a" }}
              >
                Third-Party Links
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#555", lineHeight: 1.6 }}
              >
                Our website may contain links to external sites. We're not
                responsible for the privacy practices of these third-party
                websites. We encourage you to review their privacy policies.
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Children's Privacy */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h6"
                className="sf-pro-display-medium"
                sx={{ mb: 2, color: "#1a1a1a" }}
              >
                Children's Privacy
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#555", lineHeight: 1.6 }}
              >
                Our services are not directed to individuals under 18. We don't
                knowingly collect personal information from children. If we
                learn we've collected such data, we'll delete it promptly.
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Policy Updates */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h6"
                className="sf-pro-display-medium"
                sx={{ mb: 2, color: "#1a1a1a" }}
              >
                Policy Updates
              </Typography>
              <Typography
                className="sf-pro-display-regular"
                sx={{ color: "#555", lineHeight: 1.6 }}
              >
                We may update this privacy policy periodically. We'll notify you
                of significant changes by posting the new policy on our website
                with an updated date. Your continued use of our services
                constitutes acceptance of the updated policy.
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
                Questions About Privacy?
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

export default PrivacyPolicy;

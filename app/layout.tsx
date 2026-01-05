import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter for modern feel
import "./globals.css";
import ParticlesWrapper from "./components/ParticlesWrapper"; // We'll create this

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Oluwadamilola Malomo | Frontend Engineer & React Developer",
  description:
    "Frontend Engineer specializing in React, Next.js, and modern web development. View my portfolio of responsive web applications, UI/UX implementation, and performance-optimized projects.",
  keywords: [
    "Frontend Engineer",
    "React Developer",
    "Next.js Developer",
    "Web Developer",
    "UI Developer",
    "TypeScript",
    "Responsive Design",
    "Web Development Portfolio",
  ],
  authors: [{ name: "Oluwadamilola Malomo" }],
  creator: "Oluwadamilola Malomo",
  publisher: "Oluwadamilola Malomo",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://oluwadamilolamalomo.com", // Update with your actual domain
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://oluwadamilolamalomo.com", // Update with your actual domain
    title: "Oluwadamilola Malomo | Frontend Engineer",
    description:
      "Frontend Engineer specializing in React, Next.js, and modern web development.",
    siteName: "Oluwadamilola Malomo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oluwadamilola Malomo | Frontend Engineer",
    description:
      "Frontend Engineer specializing in React, Next.js, and modern web development.",
    creator: "@damilolamalomo", // Update with your Twitter handle
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    viewportFit: "cover",
  },
  themeColor: "#08080c",
  icons: {
    icon: "/favicon.ico",
  },
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-capable": "yes",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-dark">
      <body className={`${inter.className} bg-dark text-text-light`}>
        <ParticlesWrapper /> {/* Background particles */}
        {children}
      </body>
    </html>
  );
}

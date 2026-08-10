import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/navbar";
import LenisProvider from "@/components/shared/provider/lenis-provider";
import { ThemeProvider } from "@/components/shared/provider/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://alno-mujabar.vercel.app";
const description =
  "Portfolio of Alno Mujabar — a software engineer building fast, motion-minded web interfaces with Next.js, React, and Tailwind CSS.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Alno Mujabar — Software Engineer",
    template: "%s — Alno Mujabar",
  },
  description,
  keywords: [
    "Alno Mujabar",
    "Software Engineer",
    "Frontend Developer",
    "Next.js",
    "React",
    "Tailwind CSS",
    "Portfolio",
  ],
  authors: [{ name: "Alno Mujabar", url: "https://github.com/mujabaralno" }],
  creator: "Alno Mujabar",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Alno Mujabar — Software Engineer",
    description,
    siteName: "Alno Mujabar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alno Mujabar — Software Engineer",
    description,
  },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E1E0CC" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LenisProvider>
            <Navbar />
            {children}
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Geoff Warner — Writing Through Meaninglessness",
    template: "%s | Geoff Warner",
  },
  description:
    "Exploring nihilism, meaning, and how to live fully in the face of meaninglessness. A personal blog by Geoff Warner.",
  metadataBase: new URL("https://geoffwarner.com"),
  openGraph: {
    title: "Geoff Warner — Writing Through Meaninglessness",
    description:
      "Exploring nihilism, meaning, and how to live fully in the face of meaninglessness.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Geoff Warner — Writing Through Meaninglessness",
    description:
      "Exploring nihilism, meaning, and how to live fully in the face of meaninglessness.",
  },
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${lora.variable} ${inter.variable} font-sans antialiased bg-cream text-warm-800 dark:bg-dark-bg dark:text-dark-text transition-colors duration-300`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

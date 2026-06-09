import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mutedllc.com"),
  title: "Muted LLC | Independent AI App Studio",
  description:
    "Muted LLC is an independent AI app studio building and operating AI-powered apps, SaaS tools, automation products, and digital software products.",
  openGraph: {
    title: "Muted LLC | Independent AI App Studio",
    description:
      "Independent product studio building and operating useful AI-powered apps and digital products.",
    url: "https://mutedllc.com",
    siteName: "Muted LLC",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

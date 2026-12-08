import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import EmergencyBar from "./components/EmergencyBar";
import Header from "./components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Local plumbing and heating engineers across Northumberland and Tyneside. Boiler repairs, leaks, bathrooms, central heating and 24/7 emergency call-outs.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sleektyne.vercel.app"),
  title: site.name,
  description,
  openGraph: {
    title: site.name,
    description:
      "Boiler repairs, leaks and central heating across Northumberland and Tyneside. Fixed prices, no call-out fee. A portfolio demo site.",
    url: "/",
    siteName: site.name,
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <EmergencyBar />
        <Header />
        {children}
      </body>
    </html>
  );
}

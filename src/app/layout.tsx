import type { Metadata } from "next";
import { Geist, Geist_Mono, Bebas_Neue } from "next/font/google";
import IntroSeenMarker from "@/components/IntroSeenMarker";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mathias Becerra — Human-centered AI, robots & learning",
  description: "Mathias Becerra designs and studies human-centered AI and social robots for learning and connection, built with communities in Peru and at Stanford.",
  openGraph: {
    title: "Mathias Becerra — Human-centered AI, robots & learning",
    description: "Mathias Becerra designs and studies human-centered AI and social robots for learning and connection, built with communities in Peru and at Stanford.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0d0d0d] text-[#f0ede6]" suppressHydrationWarning>
        <IntroSeenMarker />
        {children}
      </body>
    </html>
  );
}

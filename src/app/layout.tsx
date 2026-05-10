import type { Metadata } from "next";
import { DM_Sans, Geist_Mono, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anas Ahmad — Senior Software Engineer",
  description:
    "Portfolio of Anas Ahmad — .NET, React, microservices, and Azure. Based in Lahore, Pakistan.",
  openGraph: {
    title: "Anas Ahmad — Senior Software Engineer",
    description:
      ".NET developer building scalable web applications and cloud-native systems.",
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
      className={`${syne.variable} ${dmSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="font-sans min-h-full">{children}</body>
    </html>
  );
}

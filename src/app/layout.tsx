import type { Metadata } from "next";
import { Sora, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sakti Kusuma Aji — Full-Stack Developer & SaaS Builder",
  description:
    "Full-Stack Developer & SaaS Builder based in Solo, Jawa Tengah. Building high-quality web apps and SaaS products.",
  keywords: [
    "Full-Stack Developer",
    "SaaS Builder",
    "Next.js",
    "React",
    "Freelance Developer",
    "Solo",
    "Indonesia",
  ],
  authors: [{ name: "Sakti Kusuma Aji" }],
  openGraph: {
    title: "Sakti Kusuma Aji — Full-Stack Developer & SaaS Builder",
    description:
      "Full-Stack Developer & SaaS Builder based in Solo, Jawa Tengah. Building high-quality web apps and SaaS products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#0a0a0b] text-[#f8f8f8] font-body antialiased">
        {children}
      </body>
    </html>
  );
}

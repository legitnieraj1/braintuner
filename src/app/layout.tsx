import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brain Tuner by Roots | Architectural Career Consulting",
  description:
    "Navigate the complexity of architectural education with precision. Brain Tuner by Roots helps students find their unique career path through expert psychological tuning and industry insight.",
  keywords: [
    "architectural career consulting",
    "architecture students",
    "NATA",
    "JEE Architecture",
    "career guidance",
    "Brain Tuner",
    "Roots",
    "B.Arch",
  ],
  openGraph: {
    title: "Brain Tuner by Roots | Architectural Career Consulting",
    description:
      "Get clear career direction after +2. Expert consulting for architecture students.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,300,0,0&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

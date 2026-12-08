import type { Metadata } from "next";
import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";

export const metadata: Metadata = {
  title: "Gokul Gopan | Software Engineer & Full Stack Developer",
  description:
    "Portfolio of Gokul Gopan — Software Engineer & Full Stack Developer with 3.8+ years of experience in Python, Django, FastAPI, Angular, Next.js, AWS, and CI/CD.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Playfair+Display:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent-soft selection:text-foreground">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}

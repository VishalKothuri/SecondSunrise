import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { VisualEditsMessenger } from "orchids-visual-edits";
import { Navigation } from "@/components/Navigation";
import { Toaster } from "@/components/ui/sonner";
import { EmotionalModeProvider } from "@/hooks/use-emotional-mode";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Second Sunrise | Mental Health Awareness & Support",
  description: "A hub for mental health resources, support communities, and professional help. You are not alone.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <EmotionalModeProvider>
          <Navigation />
          <main>{children}</main>
          <Toaster />
          <VisualEditsMessenger />
        </EmotionalModeProvider>
      </body>
    </html>
  );
}

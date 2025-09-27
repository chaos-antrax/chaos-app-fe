import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
// import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import { Suspense } from "react";
import "./globals.css";
import { BookProvider } from "@/lib/BookContext";
// import NavigationControls from "@/components/navigation-controls";

export const metadata: Metadata = {
  title: "Chaos Translations",
  description: "Translated Novels Library",
  // generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {/* <NavigationControls /> */}
            <BookProvider>{children}</BookProvider>
          </ThemeProvider>
          {/* <Analytics /> */}
        </Suspense>
      </body>
    </html>
  );
}

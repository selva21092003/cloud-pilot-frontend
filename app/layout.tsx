import type { Metadata } from "next";
import { Inter, Roboto_Mono } from 'next/font/google';
import "./globals.css";
import { RootProviders } from "./root-providers";
import { LayoutContent } from "./layout-content";

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const roboto_mono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto-mono',
});

export const metadata: Metadata = {
  title: "CloudPilot | Infrastructure Observer",
  description: "High-fidelity telemetry for modern cloud ecosystems",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${roboto_mono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <RootProviders>
          <LayoutContent>{children}</LayoutContent>
        </RootProviders>
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Veloris — Meet Ntombi",
  description:
    "Ntombi runs the front of your business — she answers the enquiry, works out what the customer needs, and books it. The product and the demo are the same thing.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-white font-sans text-inkblack antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClientProviders } from "./providers";
import { generatePageMetadata } from "@/lib/metadata";
import CmsPreviewListener from "@/components/cms-preview-listener";

const inter = Inter({ subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("home", "Mahjong Success");
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ClientProviders>
          <CmsPreviewListener />
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}

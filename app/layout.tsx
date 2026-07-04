import type { Metadata } from "next";
import { Cormorant_Garamond, Poppins } from "next/font/google";
import "./globals.css";
import { InvitationProvider } from "@/contexts/InvitationContext";
import { MusicProvider } from "@/contexts/MusicContext";

const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
});

const bodyFont = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Wedding Invitation",
  description: "Digital Wedding Invitation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${headingFont.variable} ${bodyFont.variable}`}
    >
      <body>
  <InvitationProvider>
    <MusicProvider>
      {children}
    </MusicProvider>
  </InvitationProvider>
</body>
    </html>
  );
}

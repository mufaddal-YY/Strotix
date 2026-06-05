import { Geist, Geist_Mono } from "next/font/google";
import { ClientLogos } from "@/components/common/client-logos";
import { CtaSection } from "@/components/common/cta-section";
import { CatalogDialogProvider } from "@/components/common/catalog-download";
import { FloatingActions } from "@/components/common/floating-actions";
import { Footer } from "@/components/common/footer";
import { SiteAnimations } from "@/components/common/site-animations";
import { Header } from "@/components/nav/header";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Strotix Industrial Solutions LLP",
    template: "%s | Strotix",
  },
  description:
    "Industrial sourcing support for pharmaceutical, healthcare, food processing, manufacturing, and agrochemical requirements.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TooltipProvider>
          <CatalogDialogProvider>
            <Header />
            {children}
            <ClientLogos />
            <CtaSection />
            <Footer />
            <FloatingActions />
            <SiteAnimations />
          </CatalogDialogProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}

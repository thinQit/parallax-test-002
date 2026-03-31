import "./globals.css";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SmoothScroll } from "@/components/ui/effects/smooth-scroll";
import { ScrollProgressBar } from "@/components/ui/effects/scroll-progress-bar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-background text-foreground">
        <Navbar
          logo="Lumina Studios"
          navItems={[
            { label: "Home", href: "/" },
            { label: "Work", href: "/work" },
            { label: "Services", href: "/services" },
            { label: "Studio", href: "/studio" },
            { label: "Contact", href: "/contact" },
          ]}
          ctaLabel="Start a Project"
          ctaHref="/contact"
        />
        <ScrollProgressBar />
        <SmoothScroll>{children}</SmoothScroll>
        <Footer
          brand="Lumina Studios"
          description="Minimal design. Maximum impact."
          columns={[
            {
              title: "Pages",
              links: [
                { label: "Home", href: "/" },
                { label: "Work", href: "/work" },
                { label: "Services", href: "/services" },
                { label: "Studio", href: "/studio" },
                { label: "Contact", href: "/contact" },
              ],
            },
            {
              title: "Social",
              links: [
                { label: "Instagram", href: "https://instagram.com/luminastudios" },
                { label: "Behance", href: "https://behance.net/luminastudios" },
                { label: "Dribbble", href: "https://dribbble.com/luminastudios" },
              ],
            },
            {
              title: "Contact",
              links: [{ label: "hello@luminastudios.design", href: "mailto:hello@luminastudios.design" }],
            },
          ]}
          copyright="© 2026 Lumina Studios. All rights reserved."
        />
      </body>
    </html>
  );
}

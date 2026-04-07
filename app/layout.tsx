import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const headingFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "700"],
});

const bodyFont = Lato({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Starbucks Coffeehouse | Menu, Locations, Rewards",
  description:
    "Explore the Starbucks menu, find nearby locations with hours and amenities, learn about Starbucks® Rewards, and contact us for help.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable} font-sans bg-background text-foreground`}>
        <Navbar
          logo="Starbucks Coffeehouse"
          navItems={[
            { label: "Home", href: "/" },
            { label: "Menu", href: "/menu" },
            { label: "Locations", href: "/locations" },
            { label: "Rewards", href: "/rewards" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
          ]}
          ctaLabel="Join Rewards"
          ctaHref="/rewards"
        />
        {children}
        <Footer
          brand="Starbucks Coffeehouse"
          description="Your daily ritual—crafted coffee, fresh food, and rewards that add up."
          columns={[
            {
              title: "Explore",
              links: [
                { label: "Menu", href: "/menu" },
                { label: "Locations", href: "/locations" },
                { label: "Rewards", href: "/rewards" },
                { label: "About", href: "/about" },
              ],
            },
            {
              title: "Support",
              links: [
                { label: "Contact", href: "/contact" },
                { label: "Accessibility", href: "/about#accessibility" },
                { label: "Nutrition & Allergens", href: "https://www.starbucks.com/menu" },
              ],
            },
            {
              title: "Hours",
              links: [
                { label: "Mon–Fri: 5:30 AM–8:00 PM", href: "/locations" },
                { label: "Sat–Sun: 6:00 AM–8:00 PM", href: "/locations" },
              ],
            },
          ]}
          copyright="© 2026 Starbucks Coffeehouse. This is a demo website concept."
        />
      </body>
    </html>
  );
}

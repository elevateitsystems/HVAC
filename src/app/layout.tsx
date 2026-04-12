import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Quality Control HVAC LLC | Reliable Heating & Cooling Services",
  description: "Experience dependable comfort with Quality Control HVAC LLC. Expert heating, cooling, and air quality services for residential and light commercial projects.",
  keywords: ["HVAC", "Heating Repair", "AC Installation", "Furnace Repair", "Air Quality", "Boiler Service"],
  authors: [{ name: "Quality Control HVAC LLC" }],
  openGraph: {
    title: "Quality Control HVAC LLC",
    description: "Your home or business comfort expert. High-quality Heating, AC, and Indoor Air Quality solutions.",
    type: "website",
    locale: "en_US",
    siteName: "Quality Control HVAC",
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body suppressHydrationWarning className={`${inter.variable} ${montserrat.variable} antialiased selection:bg-primary selection:text-white`}>
        {children}
      </body>
    </html>
  );
}

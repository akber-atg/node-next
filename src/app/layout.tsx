import Navbar from "../app/navbar/header";
import Footer from "../app/navbar/footer";
import type { Metadata } from "next";
import SalonJsonLd from "../components/SalonJsonLd";
import { Playfair_Display, Inter } from "next/font/google";
import Providers from "./providers";
import "./gloabals.css";

//css
import "./gloabals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mahlaha.com"),
  title: {
    default: "Mahalaha Salon", // Used on pages without an explicit title
    template: "%s | Mahlaha Salon", // %s gets replaced by the child page's title
  },
  description:
    "Discover haircuts, hair coloring, waxing, facials, and threading at Mahlaha Salon. Serving Waukee, West Des Moines, Clive, and Urbandale, Iowa.",
  applicationName: "Mahlaha Salon",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.mahlaha.com",
    siteName: "Mahlaha Salon",
    title: "Mahlaha Salon | Haircuts & Beauty Services",
    description:
      "Explore haircuts, hair coloring, waxing, facials, and threading in the Des Moines metro area.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
        />
      </head>

      <body>
        <SalonJsonLd />
        {/* Sticky wrapper */}
        <header>
          <Navbar />
        </header>

        {/* Content grows normally */}
        <main className="page-container">
          <div className="page-content">
            <Providers>{children}</Providers>
          </div>
        </main>

        <Footer />
      </body>
    </html>
  );
}

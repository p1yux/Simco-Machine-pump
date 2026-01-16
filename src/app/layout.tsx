import { Inter, IBM_Plex_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/custom/navigations/NavBar";
import Footer from "@/components/custom/navigations/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: ["400"],
  subsets: ["latin"],
});

export const metadata = {
  title: "Simco Soda Fountains Pvt Ltd | Exclusive NUERT Distributor India",
  description:
    "Simco Soda Fountains Pvt Ltd — Exclusive distributors of NUERT pumps in India. Engineering mission-critical fluid solutions with uncompromising precision.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${ibmPlexSans.variable} ${instrumentSerif.variable} font-sans antialiased`}
      >
        {/* <SmoothScrollProvider> */}
        <NavBar />
        <main className="pt-24 lg:pt-20">{children}</main>
        <Footer />
        {/* </SmoothScrollProvider> */}
      </body>
    </html>
  );
}

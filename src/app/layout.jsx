import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/custom/navigations/NavBar";
import Footer from "@/components/custom/navigations/Footer";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Nuert",
  description: "Volumetric Vane Pump",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* <SmoothScrollProvider> */}
          <NavBar />
          <main className="pt-24 lg:pt-20">
            {children}
          </main>
          <Footer />
        {/* </SmoothScrollProvider> */}
      </body>
    </html>
  );
}

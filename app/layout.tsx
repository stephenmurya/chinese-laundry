import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chinese Laundry & Drycleaning | Dry Cleaning in Mafoluku Oshodi, Lagos",
  description:
    "Professional dry cleaning and laundry service in Mafoluku Oshodi, Lagos, offering garment care, pressing, shirt finishing, and bedding cleaning.",
  applicationName: "Chinese Laundry & Drycleaning",
  category: "Local Business",
  keywords: [
    "dry cleaning Lagos",
    "laundry service Oshodi",
    "dry cleaner Mafoluku",
    "shirt finishing Lagos",
    "bedding cleaning Lagos",
  ],
  openGraph: {
    title: "Chinese Laundry & Drycleaning",
    description:
      "Impeccable garment and textile care in Mafoluku Oshodi, Lagos.",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chinese Laundry & Drycleaning",
    description:
      "Professional dry cleaning and laundry services in Mafoluku Oshodi, Lagos.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafaf7",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NG">
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}

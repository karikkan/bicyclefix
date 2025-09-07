
import type { Metadata } from "next";
import { Geist, Geist_Mono, Pacifico } from "next/font/google";
import "./globals.css";

const pacifico = Pacifico({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-pacifico',
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BicycleFix UAE - Professional Bicycle Repair Services | Dubai, Abu Dhabi, Sharjah",
  description: "Leading bicycle repair and maintenance services across UAE. Expert bike mechanics in Dubai, Abu Dhabi, Sharjah. Quick repairs, tune-ups, and parts replacement. Book now!",
  keywords: "bicycle repair UAE, bike service Dubai, cycle repair Abu Dhabi, bicycle maintenance Sharjah, bike mechanic UAE, bicycle shop Dubai",
  openGraph: {
    title: "BicycleFix UAE - Professional Bicycle Repair Services",
    description: "Expert bicycle repair and maintenance services across UAE",
    url: "https://bicyclefix.ae",
    siteName: "BicycleFix UAE",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BicycleFix UAE - Professional Bicycle Repair Services",
    description: "Expert bicycle repair and maintenance services across UAE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pacifico.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

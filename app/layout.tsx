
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
      <head>
        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-NDNVV4CV');`
        }} />
        {/* End Google Tag Manager */}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pacifico.variable} antialiased`}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe 
            src="https://www.googletagmanager.com/ns.html?id=GTM-NDNVV4CV"
            height="0" 
            width="0" 
            style={{display: 'none', visibility: 'hidden'}}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        {children}
      </body>
    </html>
  );
}

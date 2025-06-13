import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Azure Shores - Luxury Beachside Resort",
  description:
    "Experience unparalleled luxury at Azure Shores, the worlds most beautiful beachside resort. Book your dream vacation today.",
  keywords:
    "luxury hotel, beachside resort, vacation, spa, ocean view, paradise",
  authors: [{ name: "Azure Shores Resort" }],
  openGraph: {
    title: "Azure Shores - Luxury Beachside Resort",
    description: "Experience unparalleled luxury at Azure Shores",
    images: ["/og-image.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Azure Shores - Luxury Beachside Resort",
    description: "Experience unparalleled luxury at Azure Shores",
    images: ["/twitter-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#22d3ee" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Azure Shores" />
      </head>
      <body className={`${inter.className} antialiased font-sans`}>
        <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black">
          {children}
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/serviceWorker.js')
                    .then(function(registration) {
                      console.log('SW registered: ', registration);
                    }, function(registrationError) {
                      console.log('SW registration failed: ', registrationError);
                    });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}

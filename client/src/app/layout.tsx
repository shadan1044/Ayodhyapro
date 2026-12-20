import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/header";
import Footer from "./components/footer";
import { GlobalStateProvider } from "@/context";
import { GoogleOAuthProvider } from '@react-oauth/google';


export const metadata: Metadata = {
  title: "AyodhyaPro - Your Local Guide to Ayodhya",
  description:
    "Explore Ayodhya with AyodhyaPro: Find hotels, dining options, attractions, and travel tips for your visit.",
  openGraph: {
    title: "AyodhyaPro - Your Local Guide to Ayodhya",
    description:
      "Plan your visit to Ayodhya with AyodhyaPro. Discover the best hotels, restaurants, and attractions in the city.",
    url: "https://ayodhyapro.com",
    siteName: "AyodhyaPro",
    images: [
      {
        url: "https://ayodhyapro.com/static/images/home-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Ayodhya Banner",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AyodhyaPro - Your Local Guide to Ayodhya",
    description:
      "Discover Ayodhya with AyodhyaPro: Your go-to guide for hotels, dining, and attractions.",
    images: ["https://ayodhyapro.com/static/images/home-banner.jpg"],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        {/* Injecting Clarity Script */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "pczff64a62");
            `,
          }}
        />
      </head>
      <body className=" flex flex-col min-h-screen md:max-w-[400px] w-full mx-auto">
        <GoogleOAuthProvider clientId={`${process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}`}>
          <GlobalStateProvider>
            <Header />
            <main className="flex-grow bg-[#f5f5f5]">{children}</main>
            <Footer />
          </GlobalStateProvider>
        </GoogleOAuthProvider>
      </body>
    </html>
  );
}

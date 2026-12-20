import Taxi from "./Taxi";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Taxi Services in Ayodhya - Book Reliable Rides | AyodhyaPro",
  description:
    "Find reliable taxi services in Ayodhya with AyodhyaPro. Book affordable rides, explore local attractions, and travel comfortably around the city.",
  keywords: [
    "Ayodhya taxi services",
    "taxi in Ayodhya",
    "Ayodhya transportation",
    "book a taxi Ayodhya",
    "AyodhyaPro taxi",
    "local rides Ayodhya",
    "Ayodhya car rental",
    "Ayodhya travel options",
  ],
  openGraph: {
    title: "Taxi Services in Ayodhya - Book Reliable Rides | AyodhyaPro",
    description:
      "Explore Ayodhya conveniently with AyodhyaPro's reliable taxi services. Book rides for sightseeing, local travel, and more.",
    url: "https://ayodhyapro.com/taxi",
    siteName: "AyodhyaPro",
    images: [
      {
        url: "https://ayodhyapro.com/static/images/taxi-banner.jpg",
        width: 800,
        height: 600,
        alt: "Taxi Services in Ayodhya",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Taxi Services in Ayodhya - Book Reliable Rides | AyodhyaPro",
    description:
      "Discover taxi services in Ayodhya with AyodhyaPro. Book affordable and reliable rides to explore the city's attractions and more.",
    images: ["https://ayodhyapro.com/static/images/taxi-banner.jpg"],
  },
};

export default function TaxiPage() {
  return <Taxi />;
}

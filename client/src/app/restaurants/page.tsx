import RestaurantPage from "./index";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best Restaurants in Ayodhya - Explore Dining Options | AyodhyaPro",
  description:
    "Discover the best restaurants in Ayodhya with AyodhyaPro. Explore dining options, local cuisine, and top-rated eateries for every taste and budget.",
  keywords: [
    "Ayodhya restaurants",
    "restaurants in Ayodhya",
    "Ayodhya dining",
    "local cuisine Ayodhya",
    "Ayodhya eateries",
    "AyodhyaPro restaurants",
    "places to eat in Ayodhya",
    "Ayodhya food options",
  ],
  openGraph: {
    title: "Best Restaurants in Ayodhya - Explore Dining Options | AyodhyaPro",
    description:
      "Find top restaurants in Ayodhya with AyodhyaPro. From local cuisine to popular dining spots, discover the best food options for your trip.",
    url: "https://ayodhyapro.com/restaurants",
    siteName: "AyodhyaPro",
    images: [
      {
        url: "https://ayodhyapro.com/static/images/restaurants-banner.jpg",
        width: 800,
        height: 600,
        alt: "Restaurants in Ayodhya",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Restaurants in Ayodhya - Explore Dining Options | AyodhyaPro",
    description:
      "Explore Ayodhya's best restaurants with AyodhyaPro. From street food to fine dining, find options that suit every palate.",
    images: ["https://ayodhyapro.com/static/images/restaurants-banner.jpg"],
  },
};

export default function Restaurants() {
  return (
    <>
      <RestaurantPage />
    </>
  );
}

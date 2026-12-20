import type { Metadata } from 'next';
import HotelPage from './index';

export const metadata: Metadata = {
  title: 'Hotels in Ayodhya - Find the Best Deals | AyodhyaPro',
  description:
    'Discover the best hotels in Ayodhya with AyodhyaPro. Compare prices, find deals, and choose from a wide range of accommodations for your visit to Ayodhya.',
  keywords: [
    'Ayodhya hotels',
    'hotels in Ayodhya',
    'best hotels Ayodhya',
    'Ayodhya accommodations',
    'AyodhyaPro hotels',
    'Ayodhya stays',
    'luxury hotels Ayodhya',
    'budget hotels Ayodhya',
  ],
  openGraph: {
    title: 'Hotels in Ayodhya - Find the Best Deals | AyodhyaPro',
    description:
      'Plan your stay in Ayodhya with AyodhyaPro. Explore and book top-rated hotels, from budget-friendly options to luxury stays, tailored for every traveler.',
    url: 'https://ayodhyapro.com/hotels',
    siteName: 'AyodhyaPro',
    images: [
      {
        url: 'https://ayodhyapro.com/static/images/hotels-banner.jpg',
        width: 800,
        height: 600,
        alt: 'Hotels in Ayodhya',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hotels in Ayodhya - Find the Best Deals | AyodhyaPro',
    description:
      'Plan your Ayodhya trip with AyodhyaPro. Discover the best hotels and accommodations for your stay, with options for every budget.',
    images: ['https://ayodhyapro.com/static/images/hotels-banner.jpg'],
  },
};

export default function Hotels() {
  return (
    <div>
      <HotelPage />
    </div>
  );
}

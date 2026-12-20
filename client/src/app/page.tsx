import type { Metadata } from 'next';



import AboutAyodhya from "./components/home/about-ayodhya";
import First from "./components/home/first";
import Fourth from "./components/home/fourth";
import Second from "./components/home/second";
import Third from "./components/home/third";





export const metadata: Metadata = {
  title: 'AyodhyaPro - Your Gateway to Ayodhya Tourism',
  description:
    'Discover Ayodhya with AyodhyaPro - your ultimate guide to hotels, restaurants, local attractions, taxis, flights, and events like Saryu Aarti. Plan your visit today!',
  keywords: [
    'Ayodhya',
    'Ayodhya tourism',
    'hotels in Ayodhya',
    'restaurants in Ayodhya',
    'Ayodhya events',
    'Ayodhya attractions',
    'Saryu Aarti',
    'Ayodhya flights',
    'Ayodhya taxis',
  ],
  openGraph: {
    title: 'AyodhyaPro - Your Gateway to Ayodhya Tourism',
    description:
      'Explore Ayodhya with AyodhyaPro. Find the best hotels, restaurants, local attractions, and events. Plan your perfect visit to this sacred city.',
    url: 'https://ayodhyapro.com',
    siteName: 'AyodhyaPro',
    images: [
      {
        url: 'https://ayodhyapro.com/static/images/ayodhya-banner.jpg',
        width: 800,
        height: 600,
        alt: 'AyodhyaPro Banner',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AyodhyaPro - Your Gateway to Ayodhya Tourism',
    description:
      'Discover Ayodhya with AyodhyaPro - your ultimate guide to hotels, restaurants, local attractions, and events like Saryu Aarti.',
    images: ['https://ayodhyapro.com/static/images/ayodhya-banner.jpg'],
  },
};


export default function Home() {
  return (
    <div className="pt-[24px] px-[16px]">
      <First />
      <Second />
      <AboutAyodhya />
      {/* <Fourth /> */}
      <Third />
    </div>
  );
}

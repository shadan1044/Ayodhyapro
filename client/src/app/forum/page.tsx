import FAQ from "./Forum";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ayodhya Forum - Community Q&A and Discussions | AyodhyaPro",
  description:
    "Join the AyodhyaPro Forum to discuss Ayodhya's history, attractions, travel tips, and more. Ask questions, share experiences, and connect with the community.",
  keywords: [
    "Ayodhya forum",
    "Ayodhya Q&A",
    "Ayodhya community discussions",
    "travel forum Ayodhya",
    "AyodhyaPro Forum",
    "Ayodhya tips",
    "Ayodhya history discussions",
  ],
  openGraph: {
    title: "Ayodhya Forum - Community Q&A and Discussions | AyodhyaPro",
    description:
      "Explore the AyodhyaPro Forum to ask questions, share experiences, and discuss Ayodhya's rich culture and attractions. Join the community today!",
    url: "https://ayodhyapro.com/forum",
    siteName: "AyodhyaPro",
    images: [
      {
        url: "https://ayodhyapro.com/static/images/forum-banner.jpg",
        width: 800,
        height: 600,
        alt: "Ayodhya Forum Banner",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayodhya Forum - Community Q&A and Discussions | AyodhyaPro",
    description:
      "Ask questions, share experiences, and connect with others in the AyodhyaPro Forum. Your gateway to learning about Ayodhya!",
    images: ["https://ayodhyapro.com/static/images/forum-banner.jpg"],
  },
};

export default function ForumPage() {
  return <FAQ />;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - AyodhyaPro",
  description:
    "Get in touch with AyodhyaPro for questions, feedback, or support. We’re here to help with any inquiries about our platform and services.",
  keywords: [
    "AyodhyaPro contact us",
    "contact AyodhyaPro",
    "AyodhyaPro support",
    "reach out AyodhyaPro",
    "AyodhyaPro feedback",
    "AyodhyaPro help",
    "AyodhyaPro inquiries",
  ],
  openGraph: {
    title: "Contact Us - AyodhyaPro",
    description:
      "Have questions or feedback? Contact AyodhyaPro for support and inquiries. We're here to assist you with any concerns about our platform.",
    url: "https://ayodhyapro.com/contact-us",
    siteName: "AyodhyaPro",
    images: [
      {
        url: "https://ayodhyapro.com/static/images/contact-us-banner.jpg",
        width: 800,
        height: 600,
        alt: "Contact Us Banner",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us - AyodhyaPro",
    description:
      "Reach out to AyodhyaPro for any questions, feedback, or support. We're here to assist you with all your inquiries about our platform.",
    images: ["https://ayodhyapro.com/static/images/contact-us-banner.jpg"],
  },
};



export default function ContactUs() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-6 py-8">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Contact Us
        </h1>
        <p className="text-sm text-gray-700 text-center mb-8">
          Got questions or feedback? We’re here to help!
        </p>
        <div className="space-y-4 text-gray-700 text-center">
          <p className="text-sm">
            Reach out to us at:
          </p>
          <a
            href="mailto:ayodhyapro.com@gmail.com"
            className="text-blue-600 text-sm hover:underline"
          >
            ayodhyapro.com@gmail.com
          </a>
          <p className="text-sm">
            We value your suggestions and look forward to hearing from you!
          </p>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms of Use - AyodhyaPro",
    description:
        "Read the Terms of Use for AyodhyaPro. Learn about your rights, responsibilities, and the terms that govern your use of our platform.",
    keywords: [
        "AyodhyaPro terms of use",
        "AyodhyaPro policies",
        "user agreement AyodhyaPro",
        "terms and conditions AyodhyaPro",
        "legal terms AyodhyaPro",
        "AyodhyaPro platform rules",
    ],
    openGraph: {
        title: "Terms of Use - AyodhyaPro",
        description:
            "Understand the terms and conditions for using AyodhyaPro. Learn about user responsibilities, liability disclaimers, and intellectual property rights.",
        url: "https://ayodhyapro.com/terms-of-use",
        siteName: "AyodhyaPro",
        images: [
            {
                url: "https://ayodhyapro.com/static/images/terms-of-use-banner.jpg",
                width: 800,
                height: 600,
                alt: "Terms of Use Banner",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Terms of Use - AyodhyaPro",
        description:
            "Familiarize yourself with AyodhyaPro's Terms of Use. Review our policies and your responsibilities while using our platform.",
        images: ["https://ayodhyapro.com/static/images/terms-of-use-banner.jpg"],
    },
};

export default function TermsOfUse() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center px-6 py-8">
            <div className="w-full max-w-4xl bg-white rounded-lg shadow-md p-6">
                <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
                    Terms of Use
                </h1>
                <p className="text-sm text-gray-600 text-center mb-8">
                    Effective Date: 1 December, 2024
                </p>
                <div className="space-y-6 text-gray-700">
                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            1. Purpose of Service
                        </h2>
                        <p className="text-sm">
                            ○ AyodhyaPro provides information on hotels, restaurants, flights, taxis, and nearby places in Ayodhya.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            2. No Guarantee of Accuracy
                        </h2>
                        <p className="text-sm">
                            ○ While we strive for accuracy, AyodhyaPro is not responsible for any errors, omissions, or outdated information.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            3. Prohibited Activities
                        </h2>
                        <p className="text-sm">
                            ○ Users shall not misuse the platform, including but not limited to uploading malicious content, engaging in unlawful activities, or impersonating others.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            4. Intellectual Property
                        </h2>
                        <p className="text-sm">
                            ○ All content on AyodhyaPro, unless otherwise stated, is the intellectual property of AyodhyaPro and its affiliates. Unauthorized use is prohibited.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            5. Liability Disclaimer
                        </h2>
                        <p className="text-sm">
                            ○ AyodhyaPro is not liable for any damages or losses resulting from the use of the platform or reliance on its content.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            6. Modification of Terms
                        </h2>
                        <p className="text-sm">
                            ○ These terms may be updated periodically. Continued use of the platform constitutes acceptance of any changes.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}

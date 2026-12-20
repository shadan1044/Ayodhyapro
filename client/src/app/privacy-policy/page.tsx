import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy - AyodhyaPro",
    description:
        "Learn about AyodhyaPro's Privacy Policy. Understand how we collect, use, and safeguard your data while providing access to our platform.",
    keywords: [
        "AyodhyaPro privacy policy",
        "data protection AyodhyaPro",
        "user privacy AyodhyaPro",
        "AyodhyaPro data collection",
        "privacy policy for AyodhyaPro",
        "user data rights AyodhyaPro",
        "AyodhyaPro security policy",
    ],
    openGraph: {
        title: "Privacy Policy - AyodhyaPro",
        description:
            "Read AyodhyaPro's Privacy Policy to understand how we protect your data. Learn about data collection, security measures, and your privacy rights.",
        url: "https://ayodhyapro.com/privacy-policy",
        siteName: "AyodhyaPro",
        images: [
            {
                url: "https://ayodhyapro.com/static/images/privacy-policy-banner.jpg",
                width: 800,
                height: 600,
                alt: "Privacy Policy Banner",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Privacy Policy - AyodhyaPro",
        description:
            "Learn how AyodhyaPro protects your data with our Privacy Policy. Understand the measures we take to ensure your privacy and security.",
        images: ["https://ayodhyapro.com/static/images/privacy-policy-banner.jpg"],
    },
};

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center px-6 py-8">
            <div className="w-full max-w-4xl bg-white rounded-lg shadow-md p-6">
                <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
                    Privacy Policy
                </h1>
                <p className="text-sm text-gray-600 text-center mb-8">
                    Effective Date: 1 December, 2024
                </p>
                <div className="space-y-6 text-gray-700">
                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            Data Collection and Use
                        </h2>
                        <p className="text-sm">
                            <span className="font-semibold">1. Information We Collect</span>
                            <br />○ We collect your name and email address solely for the purpose
                            of providing access to our platform.
                        </p>
                        <p className="text-sm mt-4">
                            <span className="font-semibold">2. Purpose of Data Processing</span>
                            <br />○ The collected information is used only to authenticate your
                            access to AyodhyaPro. This ensures that your sessions are secure and
                            personalized.
                        </p>
                        <p className="text-sm mt-4">
                            <span className="font-semibold">3. No Sale or External Use of Data</span>
                            <br />○ We do not sell, share, or use your data for any purpose other
                            than providing access to our platform.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            Data Storage
                        </h2>
                        <p className="text-sm">
                            ● While your data is temporarily stored in our database during active
                            sessions, it is not retained permanently or used for analytics,
                            marketing, or any other purposes.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            Security Measures
                        </h2>
                        <p className="text-sm">
                            ● We implement industry-standard security practices to safeguard your
                            data against unauthorized access, alteration, or disclosure.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            Third-Party Services
                        </h2>
                        <p className="text-sm">
                            ● AyodhyaPro does not share your information with third-party services
                            unless required by law or to fulfill platform functionalities.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            Your Rights
                        </h2>
                        <p className="text-sm">
                            ● You have the right to access, update, or request the deletion of
                            your information at any time. For such requests, please contact us at{" "}
                            <a
                                href="mailto:ayodhyapro.com@gmail.com"
                                className="text-blue-600 hover:underline"
                            >
                                ayodhyapro.com@gmail.com
                            </a>
                            .
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            Changes to this Policy
                        </h2>
                        <p className="text-sm">
                            ● Any updates to this Privacy Policy will be posted on this page with
                            the updated effective date.
                        </p>
                    </section>

                    <section className="mt-8">
                        <p className="text-sm text-gray-700 text-center">
                            For any questions or concerns, please reach out to us at{" "}
                            <a
                                href="mailto:ayodhyapro.com@gmail.com"
                                className="text-blue-600 hover:underline"
                            >
                                ayodhyapro.com@gmail.com
                            </a>
                            .
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}

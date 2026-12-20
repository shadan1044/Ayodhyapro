import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "User Agreement - AyodhyaPro",
    description:
        "Review the User Agreement for AyodhyaPro. Understand your rights, responsibilities, and terms of usage when accessing our platform.",
    keywords: [
        "AyodhyaPro user agreement",
        "terms of use AyodhyaPro",
        "AyodhyaPro policies",
        "user responsibilities AyodhyaPro",
        "AyodhyaPro legal terms",
        "platform rules AyodhyaPro",
        "user terms AyodhyaPro",
    ],
    openGraph: {
        title: "User Agreement - AyodhyaPro",
        description:
            "Learn about the User Agreement for AyodhyaPro. Understand the terms, compliance requirements, and responsibilities for using the platform.",
        url: "https://ayodhyapro.com/user-agreement",
        siteName: "AyodhyaPro",
        images: [
            {
                url: "https://ayodhyapro.com/static/images/user-agreement-banner.jpg",
                width: 800,
                height: 600,
                alt: "User Agreement Banner",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "User Agreement - AyodhyaPro",
        description:
            "Familiarize yourself with AyodhyaPro's User Agreement. Understand the terms of use, compliance requirements, and user responsibilities.",
        images: ["https://ayodhyapro.com/static/images/user-agreement-banner.jpg"],
    },
};


export default function UserAgreement() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center px-6 py-8">
            <div className="w-full max-w-4xl bg-white rounded-lg shadow-md p-6">
                <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
                    User Agreement
                </h1>
                <p className="text-sm text-gray-600 text-center mb-8">
                    Effective Date: 1 December, 2024
                </p>
                <div className="space-y-6 text-gray-700">
                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            1. Acknowledgment
                        </h2>
                        <p className="text-sm">
                            ○ You understand that AyodhyaPro does not store or process personal data.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            2. Compliance with Laws
                        </h2>
                        <p className="text-sm">
                            ○ Users agree to use the platform in compliance with applicable Indian laws, including the Information Technology Act, 2000.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            3. Third-Party Content
                        </h2>
                        <p className="text-sm">
                            ○ AyodhyaPro is not responsible for third-party content or links accessed through the platform.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            4. Indemnity
                        </h2>
                        <p className="text-sm">
                            ○ Users agree to indemnify and hold harmless AyodhyaPro from any claims or disputes arising from their use of the platform.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            5. Termination of Use
                        </h2>
                        <p className="text-sm">
                            ○ AyodhyaPro reserves the right to terminate user access for violations of these terms.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}

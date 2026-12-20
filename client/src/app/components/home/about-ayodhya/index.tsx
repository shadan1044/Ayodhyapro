"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";



interface Moment {
    id: string;
    title: string;
    slug: string;
    html: string;
    feature_image: string | null;
    published_at: string;
    tags: { id: string; name: string; url: string }[];
    primary_tag: { id: string; name: string; url: string };
    url: string;
    excerpt: string;
}

export default function AboutAyodhya() {
    const [momentsData, setMomentsData] = useState<Moment[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        // Fetch data for 'About' articles
        const fetchMomentsData = async () => {
            try {
                const response = await axios.get<{ data: Moment[] }>(
                    `${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/ghost/about-all`
                );
                setMomentsData(response.data.data);
                setLoading(false);
            } catch (err: unknown) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to fetch moments data"
                );
                setLoading(false);
            }
        };

        fetchMomentsData();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    const truncateExcerpt = (excerpt: string, charLimit: number) => {
        if (excerpt.length <= charLimit) return excerpt;
        return excerpt.slice(0, charLimit) + "...";
    };

    return (
        <div className="my-[32px]">
            <h2 className="font-[700] text-[16px] mb-[8px] tracking-[-0.32px] leading-none">About Ayodhya</h2>
            <div className="w-full flex justify-between items-center flex-row gap-[15px] md:gap-4 overflow-x-auto scrollbar-hide">
                {momentsData.map((moment) => (

                    <Link href={`/blog/about/${moment.id}`}
                        key={moment.id}
                        className="relative z-10 min-w-[329px] sm:min-w-[300px] h-[196px] bg-gray-300 rounded-[12px] bg-cover bg-center flex justify-end p-[8px] items-start flex-col cursor-pointer overflow-hidden "
                        style={{ backgroundImage: `url(${moment.feature_image || ''})` }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-50"></div>
                        <div className="z-50 w-[314px] flex ">
                            <p className="text-[#F2F2F2] leading-none tracking-tight text-[12px] font-[500]">
                                {truncateExcerpt(moment.excerpt, 80)}
                                <span>
                                    <Link
                                        href={`/blog/about/${moment.id}`}
                                        className="text-white font-[700] text-[12px] ml-[4px]"
                                    >
                                        Read More
                                    </Link>
                                </span>
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

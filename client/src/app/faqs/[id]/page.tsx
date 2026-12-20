'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from "next/link";
import axios from 'axios';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

interface Question {
    createdAt: string;
    id: string;
    doubt: string;
    answer?: string;
}

const FAQPage = () => {
    const { id } = useParams(); // Extract the ID from the dynamic route
    const [question, setQuestion] = useState<Question | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchQuestion = async () => {
            try {
                setLoading(true);
                const response = await axios.get(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/ghost/forum/${id}`);
                const data = response.data.data;

                // Map the data to the Question interface
                const mappedQuestion: Question = {
                    createdAt: data.createdAt || new Date().toISOString(),
                    id: data.id,
                    doubt: data.title,
                    answer: data.html,
                };

                setQuestion(mappedQuestion);
            } catch (err: any) {
                setError(err.response?.data?.message || "Failed to fetch the FAQ.");
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchQuestion();
    }, [id]);

    if (loading) {
        return (
            <div className="px-[16px] py-[24px]">
                <Skeleton count={1} width={100} height={30} className="mb-[16px]" />
                <Skeleton count={1} width={300} height={40} className="mb-[24px]" />
                <Skeleton count={1} width="100%" height={150} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center mt-[50px] text-[16px] font-[500] text-red-500">
                {error}
            </div>
        );
    }

    if (!question) {
        return <div className="text-center mt-[50px] text-[16px] font-[500]">FAQ not found.</div>;
    }

    return (
        <div className="bg-[#F9F9F9] py-[24px] px-[16px] mx-auto">
            <Link href="/forum" className="z-50 cursor-pointer">
                <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                    className="w-[24px] h-[24px] z-50 text-[#0C0C0C]"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        fillRule="evenodd"
                        d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                        clipRule="evenodd"
                    ></path>
                </svg>
            </Link>
            <div className='flex gap-[4px] mb-[24px] mt-[20px] justify-start items-center text-[24px] font-[700]'>
                {/* <span>Frequently asked questions</span> */}
            </div>
            <div
                className="min-h-[132px] flex flex-col bg-[#F5F5F5] py-[16px] px-[8px] rounded-[12px] my-[12px] border-[1px] border-[#7D7D7D]"
            >
                <h3 className="text-[16px] font-[500]">{question.doubt}</h3>
                <hr className="h-[1px] mt-[8px] border-[#C4C4C4]" />
                <div
                    className="mt-[18px] text-[12px] font-[400] text-[#7D7D7D] text-justified"
                    dangerouslySetInnerHTML={{ __html: question.answer || "No answer available." }}
                />
            </div>
        </div>
    );
};

export default FAQPage;

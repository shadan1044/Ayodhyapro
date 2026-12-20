'use client';

import { useRouter } from "next/navigation";
import { FiPhoneCall } from "react-icons/fi";
import { TiMessages } from "react-icons/ti";
import { useGlobalState } from "@/context";
import Link from "next/link";

const Profile = () => {

    const { auth, setAuth } = useGlobalState();
    const router = useRouter();
    const handleLogout = () => {
        setAuth({ user: null, token: "" });
        if (typeof window !== 'undefined') {
            localStorage.removeItem('auth');
        };
        router.replace("/login");
    };

    return (
        <div className="min-h-screen py-16 px-[16px]">
            <div className="container mx-auto">
                {/* Profile Card */}
                <div className="mx-auto w-full bg-[#F5F5F5] border-2 border-[#7D7D7D] rounded-xl p-6 flex items-center space-x-4 mb-8">
                    {/* Placeholder Circle with First Letter of Name */}
                    <div className="w-16 h-16 border-2 border-black rounded-full flex items-center justify-center">
                        <span className="w-full h-full bg-gray-300 flex items-center justify-center rounded-full text-2xl font-bold text-black">
                            {auth?.user?.name?.[0].toUpperCase()}
                        </span>
                    </div>

                    {/* User Name */}
                    <div>
                        <h2 className="font-bold text-base md:text-xl">{auth?.user?.name}</h2>
                        <p className="text-gray-600 text-xs md:text-base">{auth?.user?.email}</p>
                    </div>
                </div>

                <div className="mx-auto w-full h-[1px] bg-[#C4C4C4] mb-8"></div>

                {/* Options */}
                <div className="mx-auto w-full space-y-4">
                    {/* My Questions */}
                    <Link href='/forum' className="bg-[#F5F5F5] border-2 border-[#7D7D7D] rounded-xl flex items-center p-4 cursor-pointer hover:bg-gray-50">
                        <TiMessages className="text-2xl mr-4 text-[#7D7D7D]" />
                        <p className="flex-grow font-medium text-gray-800">My questions</p>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-6 h-6 text-gray-400"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>

                    {/* Contact Us */}

                    <Link href="/contact-us" className="bg-[#F5F5F5] border-2 border-[#7D7D7D] rounded-xl flex items-center p-4 cursor-pointer hover:bg-gray-50">
                        <FiPhoneCall className="text-2xl mr-4 text-[#7D7D7D]" />
                        <p className="flex-grow font-medium text-gray-800">Contact Us</p>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-6 h-6 text-gray-400"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>


                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        className="w-full bg-[#F5F5F5] text-black font-medium text-center p-4 rounded-xl border-2 border-[#7D7D7D] hover:bg-[#e05a05] transition-colors"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Profile;

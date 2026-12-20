'use client';
import { FiSearch } from "react-icons/fi";
import { HiArrowLeft } from "react-icons/hi";
import { HiOutlineArrowRight } from "react-icons/hi";
import Link from "next/link";
import axios from "axios";
import { useState, useEffect } from "react";
import NearbyCard from "./components/nearby-card";
import Image from "next/image";
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'



interface Nearby {
    id: string;
    name: string;
    rating: number;
    distanceFromMandir: string;
    location: string | null; // Since location can be null
    openingTime: string;
    closingTime: string;
    daysOpen: string;
    mapLink: string;
    images: string[]; // Array of image URLs for the restaurant
    createdAt: string; // Dates are in ISO format strings
    updatedAt: string;
}

export default function Nearby() {
    const [nearby, setNearby] = useState<Nearby[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredNearby, setFilteredNearby] = useState<Nearby[]>([]);
    const [loading, setLoading] = useState(true);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
    };

    const handleBackClick = () => {
        window.history.back();
    };

    useEffect(() => {
        const fetchNearby = async () => {
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/nearby/get-all`);
                setNearby(response.data.data);
            } catch (error) {
                console.error("Error fetching nearby places:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchNearby();
    }, []);

    useEffect(() => {
        const filtered = nearby.filter((item) =>
            item.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredNearby(filtered);
    }, [searchQuery, nearby]);


    const handleCardClick = (id: string) => {
        sessionStorage.setItem('scrollPosition', window.scrollY.toString());
    };

    useEffect(() => {
        if (!loading) {
            const scrollPosition = sessionStorage.getItem('scrollPosition');
            if (scrollPosition) {
                const targetPosition = parseInt(scrollPosition, 10);
                const interval = setInterval(() => {
                    const currentPosition = window.scrollY;
                    if (currentPosition < targetPosition) {
                        window.scrollBy(0, targetPosition - currentPosition); // Adjust the scroll step as needed
                    } else {
                        clearInterval(interval);
                    }
                }, 10); // Adjust the interval time as needed
    
                setTimeout(() => {
                    clearInterval(interval);
                }, 1000); // Stop trying after 1 second
            }
            sessionStorage.setItem('scrollPosition', '0');
        }
    }, [loading]);


    return (
        <div className="bg-[#F9F9F9]">
            {
                loading ? (
                    <>
                        <Skeleton count={1} width={119} height={40} className="ml-[16px] mt-[16px] rounded-[8px]" />
                        <Skeleton count={1} width={361} height={36} className="mx-[16px] mt-[34px] mb-[42px] rounded-[8px]" />
                        <Skeleton count={10} width={361} height={204} className="mx-[16px] mb-[16px] rounded-[8px]" />
                    </>
                ) : (
                    <>

                        {/* Search Header */}
                        <div className="sticky top-0 z-50">
                            <div className="relative bg-[#F5F5F5] flex justify-center items-start gap-[34px] flex-col p-[16px] shadow-sm text-white min-h-[144px] bg-[url('/assets/jpgs/nearby-places-banner.jpg')] bg-cover bg-no-repeat bg-center overflow-hidden">
                                <div className="absolute inset-0 bg-black opacity-50"></div>
                                <div className="flex gap-[4px] items-center h-[40px]">
                                    <Link href="/" className="z-50" ><HiArrowLeft className="text-2xl m-[8px] text-[#F5F5F5]" /></Link>
                                    <h2 className="text-2xl font-[700] z-50 tracking-[-0.32px] leading-none text-[#F2F2F2]">Explore Ayodhya</h2>
                                </div>

                                <div className="w-full rounded-[12px] flex justify-start items-center px-[16px] py-[6px] overflow-hidden bg-[#F5F5F5]  z-50">
                                    <Image priority src={'/assets/svgs/res-search.svg'} alt='search' height='24' width='24' />
                                    <input
                                        type="search"
                                        name="search"
                                        id="search"
                                        className="w-full text-[16px] font-[400] focus:outline-none pl-[8px] bg-[#F5F5F5] tracking-[-0.32px] leading-none placeholder:text-[#2B2B2B] text-black"
                                        placeholder="Search by name"
                                        value={searchQuery}
                                        onChange={handleSearchChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <ul className="grid grid-cols-1 gap-[16px] mt-[24px] pb-[24px] px-[16px]">
                            {filteredNearby.length > 0 ? (
                                filteredNearby.map((nearby, index) => (
                                    <li key={index} onClick={() => handleCardClick(nearby.id)}>
                                        <NearbyCard nearby={nearby} />
                                    </li>
                                ))
                            ) : (
                                <div className="text-center h-[800px] text-gray-500 mt-8">
                                    No results found.
                                </div>
                            )}
                        </ul>
                    </>
                )
            }


        </div >
    );
}

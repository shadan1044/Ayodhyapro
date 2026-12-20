"use client";

import { useState, useEffect } from 'react';
import Link from "next/link";
import Image from 'next/image';
import axios from 'axios';
import { FiArrowUpRight } from "react-icons/fi";
import { ClassNames } from '@emotion/react';

// import { useRouter } from 'next/router';



interface Restaurant {
    id: string;
    name: string;
}

interface NearbyPlace {
    id: string;
    name: string;
}

interface Hotel {
    id: string;
    name: string;
}

interface SearchResults {
    restaurants: Restaurant[];
    nearbyPlaces: NearbyPlace[];
    hotels: Hotel[];
}

export default function First() {
    const [isFocused, setIsFocused] = useState(false); // Track input focus
    const [hasText, setHasText] = useState(false); // Track if input has text
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setResults] = useState<SearchResults>({ restaurants: [], nearbyPlaces: [], hotels: [] });

    // Handle input change
    const handleInputChange = (e: any) => {
        const value = e.target.value;
        setSearchTerm(value);
        setHasText(value.length > 0);
    };

    // const router = useRouter();


    // Fetch search results when searchTerm changes
    useEffect(() => {
        const fetchResults = async () => {
            if (searchTerm.length > 0) {
                try {
                    const response = await axios.get(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/mastersearch/search?searchTerm=${searchTerm}`);
                    setResults(response.data);
                } catch (error) {
                    console.error('Error fetching search results:', error);
                }
            } else {
                setResults({ restaurants: [], nearbyPlaces: [], hotels: [] });
            }
        };

        fetchResults();
    }, [searchTerm]);


    // Handle focus and blur events
    const handleFocus = () => setIsFocused(true);
    const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
        setIsFocused(false);
        setHasText(event.target.value.length > 0); // Update hasText on blur
    };

    const handleNavigation = (type: string, id: string | number) => {
        window.location.href = `/${type}/${id}`;
    };

    return (
        <div>
            <Image priority className='mb-[12px]' src='/assets/pngs/logo.png' width={76} height={41} alt='logo' />
            <div className="bg-[#F5F5F5] border-[1px] border-[#7D7D7D] rounded-[12px] flex items-center mb-8 px-[16px] py-[12px] overflow-hidden">
                <Image priority className="mr-[12px]" src={'/assets/svgs/search.svg'} alt="search" height={24} width={24} />
                <div className="relative w-full">
                    <input
                        type="search"
                        name="search"
                        id="search"
                        className="w-full bg-transparent focus:outline-none"
                        placeholder=" "
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        onChange={handleInputChange}
                    />
                    {!isFocused && !hasText && (
                        <span className="absolute text-[16px] font-[400] left-0 top-1/2 transform -translate-y-1/2 text-[#2B2B2B] pointer-events-none tracking-[-0.32px] leading-none">
                            Search for{'  '}
                            <span className="dynamic-text w-[100px]">
                                <span className="text-[#EF6307]">Hotels</span>
                                <span className="text-[#20B2AA]">Restaurants</span>
                                <span className="text-red-600">Places</span>
                            </span>

                        </span>
                    )}


                </div>

            </div>

            {results && hasText && (
                <div className="relative">
                    <div className="absolute bg-[#f5f5f5] w-full z-[9000] p-[16px] h-[2000px] overflow-auto shadow-custom-infinite">
                        {results.restaurants && results.restaurants.length > 0 && (
                            <div>
                                <h2 className="my-4 text-[#20B2AA]">Restaurants</h2>
                                <ul className="list-inside space-y-2">
                                    {results.restaurants.map((restaurant) => (
                                        <li
                                            key={restaurant.id}
                                            className="flex items-center text-lg space-x-2 cursor-pointer hover:bg-gray-200 p-2 rounded"
                                            onClick={() => handleNavigation('restaurants', restaurant.id)}
                                        >
                                            <FiArrowUpRight />
                                            <span>{restaurant.name}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {results.nearbyPlaces && results.nearbyPlaces.length > 0 && (
                            <div>
                                <h2 className="my-4 text-red-600">Nearby Places</h2>
                                <ul className="list-inside space-y-2">
                                    {results.nearbyPlaces.map((place) => (
                                        <li
                                            key={place.id}
                                            className="flex items-center text-lg space-x-2 cursor-pointer hover:bg-gray-200 p-2 rounded"
                                            onClick={() => handleNavigation('nearby', place.id)}
                                        >
                                            <FiArrowUpRight />
                                            <span>{place.name}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {results.hotels && results.hotels.length > 0 && (
                            <div>
                                <h2 className="my-4 text-[#EF6307]">Hotels</h2>
                                <ul className="list-inside space-y-2">
                                    {results.hotels.map((hotel) => (
                                        <li
                                            key={hotel.id}
                                            className="flex items-center text-lg space-x-2 cursor-pointer hover:bg-gray-200 p-2 rounded"
                                            onClick={() => handleNavigation('hotels', hotel.id)}
                                        >
                                            <FiArrowUpRight />
                                            <span>{hotel.name}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {(!results.restaurants || results.restaurants.length === 0) &&
                            (!results.nearbyPlaces || results.nearbyPlaces.length === 0) &&
                            (!results.hotels || results.hotels.length === 0) && (
                                <div className="text-lg">No search results found.</div>
                            )}
                    </div>
                </div>
            )}







            <div className="flex flex-col gap-4">
                <div className="flex gap-[18px]">
                    {/* Hotels */}
                    <Link href="/hotels" className="relative w-full h-[100px] bg-cover bg-no-repeat bg-center rounded-[12px] overflow-hidden shadow-custom-complex border border-[#7D7D7D] bg-[url('/assets/jpgs/hotel.jpg')]">
                        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.85)] via-[rgba(0,0,0,0.64)] to-transparent opacity-100"></div>
                        <div className="relative z-10 flex justify-center items-end p-5 text-white min-h-[110px]">
                            <h2 className="text-[24px] font-bold tracking-[-0.32px] leading-none">Hotels</h2>
                        </div>
                    </Link>

                    {/* Restaurants */}
                    <Link href="/restaurants" className="relative w-full h-[100px] bg-cover bg-no-repeat bg-center rounded-[12px] overflow-hidden shadow-custom-complex border border-[#7D7D7D] bg-[url('/assets/jpgs/restaurant.webp')]">
                        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.85)] via-[rgba(0,0,0,0.64)] to-transparent opacity-100"></div>
                        <div className="relative z-10 flex justify-center items-end p-5 text-white min-h-[110px]">
                            <h2 className="text-[24px] font-bold tracking-[-0.32px] leading-none">Restaurants</h2>
                        </div>
                    </Link>
                </div>

                <div className="flex gap-4">
                    {/* Flights */}
                    <Link href="/nearby" className="relative w-full h-[100px] bg-cover bg-no-repeat bg-center rounded-[12px] overflow-hidden shadow-custom-complex border border-[#7D7D7D] bg-[url('/assets/jpgs/nearby-places-banner.jpg')]">
                        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.85)] via-[rgba(0,0,0,0.64)] to-transparent opacity-70"></div>
                        <div className="relative z-10 flex justify-center items-end p-5 text-white min-h-[110px]">
                            <h2 className="text-[24px] font-bold tracking-[-0.32px] leading-none">Nearby</h2>
                        </div>
                    </Link>

                    {/* Taxi */}
                    <Link href="/taxi" className="relative w-full h-[100px] bg-cover bg-no-repeat bg-center rounded-[12px] overflow-hidden shadow-custom-complex border border-[#7D7D7D] bg-[url('/assets/jpgs/taxi.jpg')]">
                        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.85)] via-[rgba(0,0,0,0.64)] to-transparent opacity-100"></div>
                        <div className="relative z-10 flex justify-center items-end p-5 text-white min-h-[110px]">
                            <h2 className="text-[24px] font-bold tracking-[-0.32px] leading-none">Taxi</h2>
                        </div>
                    </Link>
                </div>
            </div>

            <style jsx>{`
                .dynamic-text {
    position: relative;
    height: 1em;
    overflow: hidden;
    margin-left: 5px;
}

.dynamic-text span {
    position: absolute;
    width: 100%;
    opacity: 0;
    transform: translateY(50%);
    animation: slide 4.5s infinite; /* Reduced total duration */
}

.dynamic-text span:nth-child(1) {
    animation-delay: 0s;
}

.dynamic-text span:nth-child(2) {
    animation-delay: 1.5s;
}

.dynamic-text span:nth-child(3) {
    animation-delay: 3s;
}

@keyframes slide {
    0%, 5% {
        opacity: 0;
        transform: translateY(50%);
    }
    10%, 30% {
        opacity: 1;
        transform: translateY(0);
    }
    35%, 40% {
        opacity: 0;
        transform: translateY(-50%);
    }
    100% {
        opacity: 0;
        transform: translateY(-50%);
    }
}
            `}</style>
        </div>
    );
}

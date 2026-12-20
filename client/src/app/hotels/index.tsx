'use client';
import { HiArrowLeft } from "react-icons/hi";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import axios from "axios";
import HotelCard from "./components/hotel-card";
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { useRef } from "react";



interface Hotel {
    id: string;
    name: string;
    ratings: number;
    priceForOne: string;
    contact: string | null;
    location: string | null;
    checkIn: string | null;
    checkOut: string | null;
    mapLink: string | null;
    images: string[];
    distanceFromTemple: number | null;
    distanceFromCC: number | null;
    distanceFromAirport: number | null;
}


export default function Hotels() {
    const [hotels, setHotels] = useState<Hotel[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredHotels, setFilteredHotels] = useState<Hotel[]>([]);
    const [loading, setLoading] = useState(true);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [sortCriteria, setSortCriteria] = useState<string>('None');



    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleHotelClick = (id: string) => {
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

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [dropdownRef]);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
    };

    // function generateSlug(name: string) {
    //     return name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    // }


    useEffect(() => {
        const fetchHotels = async () => {
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/hotel/get-all`); // Ensure this endpoint matches your backend route
                setHotels(response.data.data.sort((a: any, b: any) => {
                    if (a.contact && !b.contact) return -1;
                    if (!a.contact && b.contact) return 1;
                    return a.name.localeCompare(b.name);
                }));
            } catch (error) {
                console.error("Error fetching Hotels:", error);
            } finally {
                setLoading(false);
            }
        };
        if (hotels.length === 0) {
            fetchHotels();
        }
    }, [hotels]);

    const clearSortCriteria = () => {
        setSortCriteria('None');
        setIsDropdownOpen(false);
    }

    useEffect(() => {
        let filtered = hotels.filter((item) =>
            item.name.toLowerCase().includes(searchQuery.toLowerCase())
        );

        function getAveragePrice(priceRange: string): number {
            const prices = priceRange.replace(/₹/g, '').split('–').map(Number);
            if (prices.length === 1) {
                return prices[0]; // If there's only one price, return it.
            } else if (prices.length === 2) {
                return (prices[0] + prices[1]) / 2; // Return the average of the two prices.
            }
            return 0; // Default to 0 if no valid prices are found.
        }

        switch (sortCriteria) {
            case 'costLowToHigh':
                filtered.sort((a, b) => {
                    const aPrice = getAveragePrice(a.priceForOne);
                    const bPrice = getAveragePrice(b.priceForOne);
                    return aPrice - bPrice;
                });
                break;
            case 'costHighToLow':
                filtered.sort((a, b) => {
                    const aPrice = getAveragePrice(a.priceForOne);
                    const bPrice = getAveragePrice(b.priceForOne);
                    return bPrice - aPrice;
                });
                break;
            case 'rating':
                filtered.sort((a, b) => b.ratings - a.ratings);
                break;
            default:
                break;
        }

        setFilteredHotels(filtered);
    }, [searchQuery, hotels, sortCriteria]);

    return (
        <div className="bg-[#F5F5F5]">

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
                            <div className="relative bg-[#F5F5F5] flex justify-center items-start gap-[34px] flex-col p-[16px] shadow-sm text-white min-h-[144px] bg-[url('/assets/jpgs/bg.webp')] bg-cover bg-no-repeat bg-center overflow-hidden">
                                <div className="absolute inset-0 bg-black opacity-50"></div>
                                <div className="flex justify-start gap-[4px] items-center">
                                    <Link href="/" className="z-50 p-[8px]"><HiArrowLeft className="size-[24px]" /></Link>
                                    <h2 className="text-[24px] text-[#F2F2F2] font-[700] z-50 tracking-[-0.32px] leading-none">Hotels</h2>
                                </div>

                                <div className="w-full rounded-[12px] flex justify-start items-center gap-[8px] px-[16px] py-[6px] overflow-hidden bg-[#f5f5f5] mt-[34px] z-50">
                                    <Image priority src={'/assets/svgs/res-search.svg'} alt='search' height='24' width='24' />
                                    <input
                                        type="search"
                                        name="search"
                                        id="search"
                                        className="w-full focus:outline-none text-[16px] font-[400] bg-[#f5f5f5] tracking-[-0.32px] leading-none placeholder:text-[#2B2B2B] text-black"
                                        placeholder="Search by name"
                                        onChange={handleSearchChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="px-[16px]">
                            {/* Featured Listings */}
                            <div className="flex pt-[16px] justify-between items-center">
                                <h2 className="font-[500] text-[16px] tracking-[-0.32px] leading-[16px] text-[#2B2B2B]">Featured Listing</h2>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" onClick={toggleDropdown}>
                                    <path d="M9 5.00001C8.73478 5.00001 8.48043 5.10537 8.29289 5.2929C8.10536 5.48044 8 5.73479 8 6.00001C8 6.26523 8.10536 6.51958 8.29289 6.70712C8.48043 6.89465 8.73478 7.00001 9 7.00001C9.26522 7.00001 9.51957 6.89465 9.70711 6.70712C9.89464 6.51958 10 6.26523 10 6.00001C10 5.73479 9.89464 5.48044 9.70711 5.2929C9.51957 5.10537 9.26522 5.00001 9 5.00001ZM6.17 5.00001C6.3766 4.41448 6.75974 3.90744 7.2666 3.5488C7.77346 3.19015 8.37909 2.99756 9 2.99756C9.62091 2.99756 10.2265 3.19015 10.7334 3.5488C11.2403 3.90744 11.6234 4.41448 11.83 5.00001H19C19.2652 5.00001 19.5196 5.10537 19.7071 5.2929C19.8946 5.48044 20 5.73479 20 6.00001C20 6.26523 19.8946 6.51958 19.7071 6.70712C19.5196 6.89465 19.2652 7.00001 19 7.00001H11.83C11.6234 7.58554 11.2403 8.09258 10.7334 8.45122C10.2265 8.80986 9.62091 9.00246 9 9.00246C8.37909 9.00246 7.77346 8.80986 7.2666 8.45122C6.75974 8.09258 6.3766 7.58554 6.17 7.00001H5C4.73478 7.00001 4.48043 6.89465 4.29289 6.70712C4.10536 6.51958 4 6.26523 4 6.00001C4 5.73479 4.10536 5.48044 4.29289 5.2929C4.48043 5.10537 4.73478 5.00001 5 5.00001H6.17ZM15 11C14.7348 11 14.4804 11.1054 14.2929 11.2929C14.1054 11.4804 14 11.7348 14 12C14 12.2652 14.1054 12.5196 14.2929 12.7071C14.4804 12.8947 14.7348 13 15 13C15.2652 13 15.5196 12.8947 15.7071 12.7071C15.8946 12.5196 16 12.2652 16 12C16 11.7348 15.8946 11.4804 15.7071 11.2929C15.5196 11.1054 15.2652 11 15 11ZM12.17 11C12.3766 10.4145 12.7597 9.90744 13.2666 9.5488C13.7735 9.19015 14.3791 8.99756 15 8.99756C15.6209 8.99756 16.2265 9.19015 16.7334 9.5488C17.2403 9.90744 17.6234 10.4145 17.83 11H19C19.2652 11 19.5196 11.1054 19.7071 11.2929C19.8946 11.4804 20 11.7348 20 12C20 12.2652 19.8946 12.5196 19.7071 12.7071C19.5196 12.8947 19.2652 13 19 13H17.83C17.6234 13.5855 17.2403 14.0926 16.7334 14.4512C16.2265 14.8099 15.6209 15.0025 15 15.0025C14.3791 15.0025 13.7735 14.8099 13.2666 14.4512C12.7597 14.0926 12.3766 13.5855 12.17 13H5C4.73478 13 4.48043 12.8947 4.29289 12.7071C4.10536 12.5196 4 12.2652 4 12C4 11.7348 4.10536 11.4804 4.29289 11.2929C4.48043 11.1054 4.73478 11 5 11H12.17ZM9 17C8.73478 17 8.48043 17.1054 8.29289 17.2929C8.10536 17.4804 8 17.7348 8 18C8 18.2652 8.10536 18.5196 8.29289 18.7071C8.48043 18.8947 8.73478 19 9 19C9.26522 19 9.51957 18.8947 9.70711 18.7071C9.89464 18.5196 10 18.2652 10 18C10 17.7348 9.89464 17.4804 9.70711 17.2929C9.51957 17.1054 9.26522 17 9 17ZM6.17 17C6.3766 16.4145 6.75974 15.9074 7.2666 15.5488C7.77346 15.1902 8.37909 14.9976 9 14.9976C9.62091 14.9976 10.2265 15.1902 10.7334 15.5488C11.2403 15.9074 11.6234 16.4145 11.83 17H19C19.2652 17 19.5196 17.1054 19.7071 17.2929C19.8946 17.4804 20 17.7348 20 18C20 18.2652 19.8946 18.5196 19.7071 18.7071C19.5196 18.8947 19.2652 19 19 19H11.83C11.6234 19.5855 11.2403 20.0926 10.7334 20.4512C10.2265 20.8099 9.62091 21.0025 9 21.0025C8.37909 21.0025 7.77346 20.8099 7.2666 20.4512C6.75974 20.0926 6.3766 19.5855 6.17 19H5C4.73478 19 4.48043 18.8947 4.29289 18.7071C4.10536 18.5196 4 18.2652 4 18C4 17.7348 4.10536 17.4804 4.29289 17.2929C4.48043 17.1054 4.73478 17 5 17H6.17Z" fill="#2B2B2B" />
                                </svg>
                                {isDropdownOpen && (
                                    <>
                                        <div className="fixed inset-0 bg-white opacity-50 z-0"></div>
                                        <div ref={dropdownRef} className="absolute top-[220px] right-4 bg-[#f5f5f5] shadow-lg rounded-[12px] mt-[4px] p-2 w-[300px] z-10">
                                            <ul className="flex flex-col space-y-2">
                                                <li className="cursor-pointer hover:bg-gray-100 px-2 py-1 rounded tracking-[-0.32px] leading-none">Sort By</li>
                                                <hr />
                                                <div className="flex justify-between items-center">
                                                    <li className="cursor-pointer hover:bg-gray-100 px-2 py-1 rounded tracking-[-0.32px] leading-none">Cost: Low to High</li>
                                                    <input
                                                        type="radio"
                                                        name="sortCriteria"
                                                        className="appearance-none w-[20px] h-[20px] bg-[#C4C4C4] rounded-full checked:bg-[#EF6307] checked:border-transparent focus:outline-none"
                                                        onChange={() => { setSortCriteria('costLowToHigh'); setIsDropdownOpen(false) }}
                                                        checked={sortCriteria === 'costLowToHigh'}
                                                    />
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <li className="cursor-pointer hover:bg-gray-100 px-2 py-1 rounded tracking-[-0.32px] leading-none">Cost: High to Low</li>
                                                    <input
                                                        type="radio"
                                                        name="sortCriteria"
                                                        className="appearance-none w-[20px] h-[20px] bg-[#C4C4C4] rounded-full checked:bg-[#EF6307] checked:border-transparent focus:outline-none"
                                                        onChange={() => { setSortCriteria('costHighToLow'); setIsDropdownOpen(false) }}
                                                        checked={sortCriteria === 'costHighToLow'}
                                                    />
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <li className="cursor-pointer hover:bg-gray-100 px-2 py-1 rounded tracking-[-0.32px] leading-none">Rating</li>
                                                    <input
                                                        type="radio"
                                                        name="sortCriteria"
                                                        className="appearance-none w-[20px] h-[20px] bg-[#C4C4C4] rounded-full checked:bg-[#EF6307] checked:border-transparent focus:outline-none"
                                                        onChange={() => { setSortCriteria('rating'); setIsDropdownOpen(false) }}
                                                        checked={sortCriteria === 'rating'}
                                                    />
                                                </div>
                                                <div className="flex justify-center items-center p-2 mt-4">
                                                    <div className="flex justify-center items-center p-2 mt-4">
                                                        <button
                                                            className={`py-[8px] px-[24px] rounded-lg tracking-[-0.32px] leading-none ${sortCriteria && sortCriteria !== "None"
                                                                ? "bg-[#EF6307] text-white cursor-pointer"
                                                                : "bg-[#dcdbdb] text-[#7D7D7D] cursor-not-allowed"
                                                                }`}
                                                            onClick={sortCriteria && sortCriteria !== "None" ? clearSortCriteria : undefined}
                                                            disabled={!sortCriteria || sortCriteria === "None"} // Disabled if no filter is applied
                                                        >
                                                            Clear All
                                                        </button>
                                                    </div>

                                                </div>
                                            </ul>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Hotel Listings */}
                            <div className="grid grid-cols-1 gap-6 my-[18px]">
                                {filteredHotels.length > 0 ? (
                                    filteredHotels.map((hotel, index) => (
                                        <li key={index} className="list-none" onClick={() => handleHotelClick(hotel.id)}>
                                            <HotelCard hotel={hotel} />
                                        </li>
                                    ))
                                ) : (
                                    <div className="text-center text-gray-500 mt-8 h-[800px]">
                                        No results found.
                                    </div>
                                )}
                            </div>
                        </div>
                    </>
                )
            }


        </div>
    );
}

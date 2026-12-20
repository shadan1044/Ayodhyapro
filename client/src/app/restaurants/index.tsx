'use client';
import { HiArrowLeft } from "react-icons/hi";
import Link from "next/link";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import axios from "axios";
import { useState, useEffect } from "react";
import RestaurantCard from "./components/restaurant-card";
import Image from "next/image";
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useRef } from "react";




interface Restaurant {
    id: string;
    name: string;
    ratings: number;
    priceForOne: string;
    contact: string;
    location: string | null;
    foodType: string;
    cuisines: string | null;
    openingTime: string;
    closingTime: string;
    mapLink: string;
    images: string[];
    menuImages: string[];
    createdAt: string;
    updatedAt: string;
}

export default function Restaurants() {
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredRestaurants, setFilteredRestaurants] = useState<Restaurant[]>([]);
    const [isTopRated, setIsTopRated] = useState(false);
    const [isPureVeg, setIsPureVeg] = useState(false);
    const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]); // Multiple cuisines
    const [sortCriteria, setSortCriteria] = useState<string>('None');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isCuisineModalOpen, setIsCuisineModalOpen] = useState(false); // Cuisines modal toggle
    const [loading, setLoading] = useState(true);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const cuisineModalRef = useRef<HTMLDivElement>(null);


    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
    };

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const toggleCuisineModal = () => {
        setIsCuisineModalOpen(!isCuisineModalOpen);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
            if (cuisineModalRef.current && !cuisineModalRef.current.contains(event.target as Node)) {
                setIsCuisineModalOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [dropdownRef, cuisineModalRef]);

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

    useEffect(() => {
        const fetchRestaurants = async () => {
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/restaurants/get-all`);
                setRestaurants(response.data.data.sort((a: any, b: any) => {
                    if (a.contact && !b.contact) return -1;
                    if (!a.contact && b.contact) return 1;
                    return a.name.localeCompare(b.name);
                }));
            } catch (error) {
                console.error("Error fetching restaurants:", error);
            } finally {
                setLoading(false);
            }
        };
        if (restaurants.length === 0) {
            fetchRestaurants();
        }
    }, [restaurants]);

    useEffect(() => {
        let filtered = [...restaurants];

        if (searchQuery) {
            filtered = filtered.filter((item) =>
                item.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (isTopRated) {
            filtered = filtered.filter((item) => item.ratings >= 4.5);
        }

        if (isPureVeg) {
            filtered = filtered.filter((item) => item.foodType.toLowerCase() === "vegetarian");
        }

        if (selectedCuisines.length > 0) {
            filtered = filtered.filter((item) =>
                selectedCuisines.some((cuisine) =>
                    item.cuisines?.toLowerCase().includes(cuisine.toLowerCase())
                )
            );
        }

        function getAveragePrice(priceRange: string): number {
            const prices = priceRange.replace(/₹/g, '').split('–').map(Number);
            if (prices.length === 1) {
                return prices[0]; // If there's only one price, return it.
            } else if (prices.length === 2) {
                return (prices[0] + prices[1]) / 2; // Return the average of the two prices.
            }
            return 0; // Default to 0 if no valid prices are found.
        }

        // Apply sorting criteria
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

        setFilteredRestaurants(filtered);
    }, [searchQuery, isTopRated, isPureVeg, selectedCuisines, sortCriteria, restaurants]);

    const clearSortCriteria = () => {
        setSortCriteria('None');
        setIsDropdownOpen(false);
    }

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
                        <Skeleton count={1} width={361} height={36} className="mx-[16px] mt-[34px] rounded-[8px]" />
                        <Skeleton count={1} width={361} height={36} className="mx-[16px] mt-[34px] mb-[42px] rounded-[8px]" />
                        <Skeleton count={10} width={361} height={204} className="mx-[16px] mb-[16px] rounded-[8px]" />
                    </>
                ) : (
                    <>
                        {/* Search Header */}
                        <div className="sticky top-0 z-50">
                            <div className="relative bg-[#F5F5F5] flex justify-center items-start gap-[34px] flex-col p-[16px] shadow-sm text-white min-h-[144px] bg-[url('/assets/jpgs/restaurant.webp')] bg-cover bg-no-repeat bg-center overflow-hidden">
                                <div className="absolute inset-0 bg-black opacity-50"></div>
                                <div className="flex justify-start gap-[4px] items-center">
                                    <Link href="/" className="z-50 p-[8px]"><HiArrowLeft className="size-[24px]" /></Link>
                                    <h2 className="text-[24px] text-[#F2F2F2] font-[700] z-50 tracking-[-0.32px] leading-none">Restaurants</h2>
                                </div>

                                <div className="w-full rounded-[12px] flex justify-start items-center gap-[8px] px-[16px] py-[6px] overflow-hidden bg-white mt-[34px] z-50">
                                    <Image priority src={'/assets/svgs/res-search.svg'} alt='search' height='24' width='24' />
                                    <input
                                        type="search"
                                        name="search"
                                        id="search"
                                        className="w-full focus:outline-none text-[16px] font-[400] bg-white tracking-[-0.32px] leading-none placeholder:text-[#2B2B2B] text-black"
                                        placeholder="Search by name"
                                        onChange={handleSearchChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-[16px] pb-16 px-[16px]">
                            {/* Filters */}
                            <div className="relative">
                                <div className="flex justify-between items-center w-full mx-auto mb-[18px] overflow-x-scroll md:overflow-hidden whitespace-nowrap">
                                    <button
                                        className="py-[5px] px-[12px] gap-[8px] bg-[#F5F5F5] text-[#2B2B2B] rounded-[8px] flex items-center text-[12px] font-[400] tracking-[-0.32px] h-[32px] leading-none"
                                        onClick={toggleDropdown}
                                    >
                                        Sort By {isDropdownOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
                                    </button>
                                    <button
                                        className={`py-[5px] px-[12px] bg-[${isPureVeg ? '#EF6307' : '#F5F5F5'}] text-[${isPureVeg ? '#F5F5F5' : '#2B2B2B'}] rounded-[8px] text-[12px] h-[32px] font-[400] tracking-[-0.32px] leading-none`}
                                        onClick={() => setIsPureVeg(!isPureVeg)}
                                    >
                                        Pure Veg
                                    </button>
                                    <button
                                        className={`py-[5px] px-[12px] gap-[8px] bg-[${isTopRated ? '#EF6307' : '#F5F5F5'}] text-[${isTopRated ? '#F5F5F5' : '#2B2B2B'}] rounded-[8px] flex items-center text-[12px] h-[32px] font-[400] tracking-[-0.32px] leading-none`}
                                        onClick={() => setIsTopRated(!isTopRated)}
                                    >
                                        Top Rated
                                    </button>
                                    <button
                                        className="py-[5px] px-[12px] bg-[#F5F5F5] text-[#2B2B2B] h-[32px] rounded-[8px] text-[12px] font-[400] tracking-[-0.32px] leading-none"
                                        onClick={toggleCuisineModal}
                                    >
                                        Cuisines
                                    </button>
                                </div>

                                {/* Cuisine Modal */}
                                {isCuisineModalOpen && (
                                    <>
                                        <div className="fixed inset-0 bg-white opacity-50 z-0"></div>
                                        <div ref={cuisineModalRef} className="absolute bg-[#f5f5f5] rounded-[12px] shadow-md p-4 mt-2 z-10">
                                            <h3 className="text-lg font-semibold mb-2">Select Cuisines</h3>
                                            <div className="flex flex-wrap gap-2">
                                                {["Indian", "Chinese", "Italian", "Mexican"].map((cuisine) => (
                                                    <div key={cuisine} className="flex items-center gap-2">
                                                        <input
                                                            type="checkbox"
                                                            checked={selectedCuisines.includes(cuisine.toLowerCase())}
                                                            onChange={(e) => {
                                                                if (e.target.checked) {
                                                                    setSelectedCuisines((prev) => [...prev, cuisine.toLowerCase()]);
                                                                } else {
                                                                    setSelectedCuisines((prev) =>
                                                                        prev.filter((item) => item !== cuisine.toLowerCase())
                                                                    );
                                                                }
                                                            }}
                                                        />
                                                        <label>{cuisine}</label>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </>
                                )}

                                {isDropdownOpen && (
                                    <>
                                        <div className="fixed inset-0 bg-white opacity-50 z-0"></div>
                                        <div ref={dropdownRef} className="absolute top-8 left-0 bg-[#f5f5f5] shadow-lg rounded-[12px] mt-[4px] p-2 w-[300px] z-10">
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

                            {/* Restaurant Listings */}
                            {filteredRestaurants.length > 0 ? (
                                <ul className="grid grid-cols-1 gap-[16px] ">
                                    {filteredRestaurants.map((restaurant, index) => (
                                        <li key={index} onClick={() => handleCardClick(restaurant.id)}>
                                            <RestaurantCard restaurant={restaurant} />
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="text-center text-gray-500 h-[800px] mt-8">
                                    No results found.
                                </div>
                            )}
                        </div>
                    </>
                )
            }

        </div>
    );
}

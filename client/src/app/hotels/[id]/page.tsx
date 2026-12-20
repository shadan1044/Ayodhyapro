"use client";
import { useEffect, useState, useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import SwiperCore from "swiper";
import { useSearchParams } from "next/navigation";
import { FiPhoneCall } from "react-icons/fi";
import axios from "axios";
import Link from "next/link";
import Image from "next/image";
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation'; // Import the useRouter hook
import { useGlobalState } from '@/context';


interface Hotel {
    id: string;
    name: string;
    ratings: number | null;
    priceForOne: number | null;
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

interface HotelPageProps {
    params: {
        id: string;
    };
}

interface Review {
    id: string;
    userName: string;
    updatedAt: string;
    rating: number;
    data: string;
    entityId: string;
    userId: string;
    createdAt: string;
}

const HotelPage = ({ params: { id } }: HotelPageProps) => {
    const [hotels, setHotels] = useState<Hotel | null>(null);
    const [loading, setLoading] = useState(true);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [review, setReview] = useState('');
    const [reviewRating, setReviewRating] = useState(0);
    const [averageRating, setAverageRating] = useState(0);
    const [oneStarRating, setOneStarRating] = useState(0);
    const [twoStarRating, setTwoStarRating] = useState(0);
    const [threeStarRating, setThreeStarRating] = useState(0);
    const [fourStarRating, setFourStarRating] = useState(0);
    const [fiveStarRating, setFiveStarRating] = useState(0);
    const [loadingReviews, setLoadingReviews] = useState(true);

    const { auth } = useGlobalState();
    const router = useRouter(); // Initialize the router
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    useEffect(() => {
        setIsLoggedIn(!!auth.user);
    }, [auth.user]);

    const userName = auth.user?.name;
    const userId = auth.user?.id;


    const togglePopup = () => {
        if (!isLoggedIn) {
            // Show toast notification when the user is not logged in
            // toast.error("You must be logged in to perform this action.");
            // Redirect to sign-in page
            router.push('/login');
            return;
        }
        setIsPopupOpen(!isPopupOpen);
    };

    const handleCallClick = (contact: any) => {
        if (!isLoggedIn) {
            router.push('/login');
        } else {
            window.location.href = `tel:${contact}`; // Proceed with the call
        }
    };

    const callIcons = [
        "/assets/svgs/call-1.svg",
        "/assets/svgs/call-2.svg",
        "/assets/svgs/call-3.svg",
    ];

    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % callIcons.length);
        }, 1000); // Change image every 1 seconds
        return () => clearInterval(interval);
    }, [callIcons.length]);


    const searchParams = useSearchParams();
    const indexValue = useMemo(() => {
        const params = new URLSearchParams(searchParams);
        const indexParam = params.get("index");
        return indexParam ? parseInt(indexParam, 10) : 0;
    }, [searchParams]);

    useEffect(() => {
        const fetchHotel = async () => {
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/hotel/get-one/${id}`);
                setHotels(response.data.data);
            } catch (error) {
                console.error("Error fetching hotel:", error);
            } finally {
                setLoading(false);
            }
        };

        const fetchReviews = async () => {
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/review/reviews/${id}`);
                setReviews(response.data.data);

                if (response.data.data.length != 0) {
                    let totalRating = 0;
                    let oneStar = 0;
                    let twoStar = 0;
                    let threeStar = 0;
                    let fourStar = 0;
                    let fiveStar = 0;

                    response.data.data.forEach((rev: Review) => {
                        totalRating += rev.rating;
                        switch (rev.rating) {
                            case 1:
                                oneStar++;
                                break;
                            case 2:
                                twoStar++;
                                break;
                            case 3:
                                threeStar++;
                                break;
                            case 4:
                                fourStar++;
                                break;
                            case 5:
                                fiveStar++;
                                break;
                        }
                    });

                    setAverageRating(parseFloat((totalRating / response.data.data.length).toFixed(1)));
                    setOneStarRating(oneStar);
                    setTwoStarRating(twoStar);
                    setThreeStarRating(threeStar);
                    setFourStarRating(fourStar);
                    setFiveStarRating(fiveStar);
                }
            } catch (error) {
                console.error("Error fetching reviews:", error);
            } finally {
                setLoadingReviews(false);
            }
        };


        if (id) {
            fetchHotel();
            fetchReviews();
        }
    }, [id]);

    const handleReviewSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/review/add`, {
                entityId: id,
                data: review,
                rating: reviewRating,
                userId: userId,
                userName: userName,
            });
            setReviews([response.data.data, ...reviews]);
            setReview('');
            setReviewRating(0);
            setIsPopupOpen(false);

            let totalRating = 0;
            let oneStar = 0;
            let twoStar = 0;
            let threeStar = 0;
            let fourStar = 0;
            let fiveStar = 0;

            [response.data.data, ...reviews].forEach((review: Review) => {
                totalRating += review.rating;
                switch (review.rating) {
                    case 1:
                        oneStar++;
                        break;
                    case 2:
                        twoStar++;
                        break;
                    case 3:
                        threeStar++;
                        break;
                    case 4:
                        fourStar++;
                        break;
                    case 5:
                        fiveStar++;
                        break;
                }
            });

            setAverageRating(parseFloat((totalRating / [response.data.data, ...reviews].length).toFixed(1)));
            setOneStarRating(oneStar);
            setTwoStarRating(twoStar);
            setThreeStarRating(threeStar);
            setFourStarRating(fourStar);
            setFiveStarRating(fiveStar);
        } catch (error) {
            console.error('Error submitting review:', error);
        }
    };

    const handleShareClick = () => {
        if (navigator.share) {
            navigator.share({
                title: document.title,
                url: window.location.href,
            }).catch(console.error);
        } else {
            console.log('Share not supported on this browser');
        }
    };

    // useEffect(() => {
    //     if (!loading && hotels) {
    //         const swiperInstance = new SwiperCore('.swiper', {
    //             modules: [Navigation, Autoplay, Pagination],
    //             autoplay: {
    //                 delay: 3000,
    //                 disableOnInteraction: false,
    //             },
    //             navigation: {
    //                 nextEl: null,
    //                 prevEl: '.custom-prev',
    //             },
    //             pagination: {
    //                 el: '.swiper-pagination',
    //                 clickable: true,
    //             },
    //         });

    //         return () => {
    //             if (swiperInstance && swiperInstance.destroy) {
    //                 swiperInstance.destroy(true, true);
    //             }
    //         };
    //     }
    // }, [loading, hotels]);

    if (loading) return <>
        <Skeleton count={1} width={393} height={304} />
        <Skeleton count={1} width={361} height={124} className="mx-[16px] mt-[16px] rounded-[8px]" />
        <Skeleton count={10} width={361} height={250} className="mx-[16px] mt-[24px] rounded-[8px]" />
    </>;
    if (!hotels) return <div>Error: Hotel not found</div>;

    if (isNaN(indexValue)) return <p>Invalid index provided.</p>;

    if (isNaN(indexValue)) return <p>Invalid index provided.</p>;


    return (
        <div className="pb-[10px] bg-[#F9F9F9] overflow-x-hidden">
            {/* Hotel Image Slider */}
            <div className="relative bg-[#F9F9F9]">
            <button onClick={() => router.back()} className="z-50 cursor-pointer absolute top-[20px] left-[20px] text-white">
                <Image priority src="/assets/svgs/Back.svg" width={24} height={24} alt='Back icon' />
            </button>
                <Link href="#" className="z-50 cursor-pointer absolute top-[20px] right-[20px] text-white">
                    <Image priority src="/assets/svgs/share.svg" width={24} height={24} alt='Share icon' onClick={handleShareClick} />
                </Link>

                <Swiper
                    spaceBetween={50}
                    slidesPerView={1}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    modules={[Autoplay, Pagination]}
                    navigation={false}
                >
                    {hotels.images?.length > 0 ? (
                        hotels.images.map((url, index) => (
                            <SwiperSlide key={index}>
                                <div className="relative w-full h-[304px]">
                                    <div className="absolute inset-0 w-full"></div>
                                    <img
                                        src={url || 'https://cfw43.rabbitloader.xyz/eyJjIjp0cnVlLCJoIjoic3VtZXNzaG1lbm9uYXNzb2NpYXRlcy5jb20iLCJ2IjoxNDUxMTUzMzAzLCJyIjoxLCJpIjoiZTgzY2U4NDgtNzJhNS00YTVmLWJiMDctNTc3ZDM0ZGY1YjAwIn0/wp-content/uploads/2020/10/talli-turmeric-banner-2.jpg'}
                                        alt={`hotel image ${index + 1}`}
                                        className="w-full h-full object-cover bg-[#d9d9d9]"
                                        style={{
                                            backgroundColor: '#d9d9d9',
                                            objectPosition: 'center',
                                        }}
                                    />

                                </div>
                            </SwiperSlide>
                        ))
                    ) : (
                        <SwiperSlide>
                            <img src="/assets/jpgs/dummy-hotel.jpg" alt="Dummy hotel" className="w-full h-[250px] object-cover" />
                        </SwiperSlide>
                    )}
                </Swiper>
            </div>

            {/* Hotel Info */}
            <div className="px-[16px] mt-[16px]">
                <div className='flex justify-between items-center'>
                    <div className="flex justify-between items-center">
                        <h1 className="text-[24px] leading-[24px]  tacking-[-0.32px] font-[700]">{hotels.name}</h1>
                        <p className="text-sm text-gray-700 my-2">{hotels.location}</p>
                    </div>
                    <div className="flex items-center bg-[#008080] justify-center rounded-[4px] size-[24px]">
                        <span className="text-[10px] font-[500] text-[#F2F2F2] p-[4px]">{hotels.ratings}</span>
                    </div>
                </div>

                <div className='flex justify-between items-center mt-[24px]'>
                    <div className='flex items-center justify-start gap-[14px]'>
                        <Image priority src="/assets/svgs/map.svg" alt="location" width={24} height={24} />
                        <p className="cursor-pointer text-[#2B2B2B] text-[16px] font-[400]">Take me there </p>
                    </div>

                    {hotels.mapLink ? (
                        <a href={hotels.mapLink} target="_blank" rel="noopener noreferrer">
                            <Image priority src="/assets/svgs/location.svg" alt="location" width={32} height={32} />

                        </a>
                    ) : (
                        <div className="opacity-50 cursor-not-allowed">
                            <Image priority src="/assets/svgs/location.svg" alt="location" width={32} height={32} />
                        </div>
                    )}
                </div>

                <div className='flex justify-start gap-[16px] items-start mt-[24px]'>
                    <Image priority src="/assets/svgs/breakfast.svg" alt="location" width={24} height={24} />
                    <div className='flex flex-col'>
                        <p className="cursor-pointer text-[#2B2B2B] text-[16px] font-[400] leading-[16px]">Free breakfast on selected plans</p>
                        <p className='text-[#7D7D7D] text-[12px] font-[400] leading-[22px]'>Some plans include free breakfast </p>
                    </div>
                </div>

                <div className='flex justify-start gap-[16px] items-start my-[24px]'>
                    <Image priority src="/assets/svgs/calendar.svg" alt="location" width={24} height={24} />
                    <div className='flex flex-col'>
                        <p className="cursor-pointer text-[#2B2B2B] text-[16px] font-[400] leading-[16px]">Free cancellation available</p>
                        <p className='text-[#7D7D7D] text-[12px] font-[400] leading-[22px]'>with ayodhya pro </p>
                    </div>
                </div>


                {/* Amenities */}
                <div className="w-full">
                    <h2 className="text-[16px] font-[500] text-[#2B2B2B] mb-[16px]">Amenities</h2>
                    <div className="flex flex-col gap-[10px] justify-center w-[308px] mx-auto">
                        <div className="flex justify-between">
                            <div className="text-[#7D7D7D] text-[16px] font-[400]">Room service</div>
                            <div className="text-[#7D7D7D] text-[16px] font-[400]">Air conditioning</div>
                        </div>
                        <div className="flex justify-between">
                            <div className="text-[#7D7D7D] text-[16px] font-[400]">Wifi services</div>
                            <div className="text-[#7D7D7D] text-[16px] font-[400]">Laundary</div>
                        </div>
                    </div>
                </div>

                {/* Property timing */}
                <div className="mt-[24px]">
                    <h2 className="text-[16px] font-[500] mb-[16px]">Property Rules</h2>
                    <div className='flex justify-between items-center mt-[16px] mb-[8px]'>
                        <p className="text-[#7D7D7D] text-[14px] font-[400]">Opens: <span className='text-[#2B2B2B]'>{hotels.checkIn}</span></p>
                        <div className='w-[1px] h-[16px] bg-black'></div>
                        <p className="text-[#7D7D7D] text-[14px] font-[400]">Closes: <span className='text-[#2B2B2B]'>{hotels.checkOut}</span></p>
                    </div>
                </div>

                <ul className="mt-[24px] tracking-[-0.32px] text-[10px] text-[#7D7D7D] font-[400] list-disc pl-4">
                    <li>Passport, Aadhar, and Driving License are accepted as ID proof</li>
                    <li>Pets are not allowed</li>
                    <li>Outside food is not allowed</li>
                </ul>

                {/* Customer reviews */}
                <div className="relative flex items-start flex-col gap-[22px] w-full mt-[24px]">
                    <div className="flex justify-between items-center self-stretch">
                        <h2 className="text-[16px] font-[500] leading-[22px] tracking-[-0.32px]">Customer reviews</h2>
                        <button className="text-[#F2F2F2] text-[16px] font-[500] leading-[16px] bg-[#008080] rounded-[8px] py-[8px] 
                        px-[16px] flex justify-center items-center cursor-pointer" onClick={togglePopup}>Add review</button>
                    </div>

                    <div className="flex items-center justify-between w-full">
                        <div className="flex items-center flex-col gap-[12px] py-[16px] px-[12px] bg-[#008080] text-[#F2F2F2] rounded-[8px]">
                            <h3 className="text-center text-[20px] font-[500] leading-[22px] tracking-[-0.32px]">{averageRating}/5</h3>
                            <p className="text-[10px] font-[400] leading-[10px] tracking-[-0.32px]">{reviews.length} Ratings</p>
                        </div>

                        <svg xmlns="http://www.w3.org/2000/svg" width="2" height="62" viewBox="0 0 2 62" fill="none">
                            <path d="M1 1L1 61" stroke="#7D7D7D" stroke-width="2" stroke-linecap="round" />
                        </svg>

                        <div className="flex flex-col items-start gap-[4px]">
                            <div className="flex items-center gap-[8px] w-[231px] text-[#2B2B2B]">
                                <span className="text-[12px] text-[#2B2B2B] font-[400] leading-[12px] tracking-[-0.32px] w-[7px]">5</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                                    <path d="M4.12151 3.66996L0.931505 4.13246L0.875005 4.14396C0.789475 4.16667 0.711502 4.21167 0.649051 4.27436C0.5866 4.33706 0.541907 4.41521 0.519536 4.50082C0.497165 4.58644 0.497919 4.67647 0.521719 4.7617C0.545519 4.84693 0.591513 4.92432 0.655005 4.98596L2.96601 7.23546L2.42101 10.413L2.41451 10.468C2.40927 10.5564 2.42764 10.6447 2.46773 10.7237C2.50782 10.8027 2.5682 10.8697 2.64267 10.9177C2.71715 10.9657 2.80305 10.9931 2.89158 10.997C2.98011 11.0009 3.06809 10.9812 3.14651 10.94L5.99951 9.43996L8.846 10.94L8.896 10.963C8.97854 10.9955 9.06823 11.0054 9.15588 10.9918C9.24354 10.9782 9.326 10.9416 9.3948 10.8856C9.46361 10.8296 9.51628 10.7563 9.54742 10.6733C9.57856 10.5902 9.58705 10.5004 9.572 10.413L9.0265 7.23546L11.3385 4.98546L11.3775 4.94296C11.4332 4.87435 11.4697 4.79219 11.4834 4.70486C11.497 4.61753 11.4872 4.52815 11.455 4.44583C11.4229 4.3635 11.3695 4.29118 11.3002 4.23622C11.231 4.18126 11.1485 4.14563 11.061 4.13296L7.87101 3.66996L6.44501 0.779961C6.40374 0.696229 6.33986 0.625719 6.2606 0.576414C6.18134 0.527108 6.08985 0.500977 5.99651 0.500977C5.90316 0.500977 5.81167 0.527108 5.73241 0.576414C5.65315 0.625719 5.58927 0.696229 5.54801 0.779961L4.12151 3.66996Z" fill="#2B2B2B" />
                                </svg>
                                <div className="w-[168px] h-[2px] shrink-0 bg-[#B2B2B2]"></div>
                                <span className="text-[12px] text-[#2B2B2B] font-[400] leading-[12px] tracking-[-0.32px] w-[7px]">{fiveStarRating}</span>
                            </div>

                            <div className="flex items-center gap-[8px] w-[231px] text-[#2B2B2B]">
                                <span className="text-[12px] text-[#2B2B2B] font-[400] leading-[12px] tracking-[-0.32px] w-[7px]">4</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                                    <path d="M4.12151 3.66996L0.931505 4.13246L0.875005 4.14396C0.789475 4.16667 0.711502 4.21167 0.649051 4.27436C0.5866 4.33706 0.541907 4.41521 0.519536 4.50082C0.497165 4.58644 0.497919 4.67647 0.521719 4.7617C0.545519 4.84693 0.591513 4.92432 0.655005 4.98596L2.96601 7.23546L2.42101 10.413L2.41451 10.468C2.40927 10.5564 2.42764 10.6447 2.46773 10.7237C2.50782 10.8027 2.5682 10.8697 2.64267 10.9177C2.71715 10.9657 2.80305 10.9931 2.89158 10.997C2.98011 11.0009 3.06809 10.9812 3.14651 10.94L5.99951 9.43996L8.846 10.94L8.896 10.963C8.97854 10.9955 9.06823 11.0054 9.15588 10.9918C9.24354 10.9782 9.326 10.9416 9.3948 10.8856C9.46361 10.8296 9.51628 10.7563 9.54742 10.6733C9.57856 10.5902 9.58705 10.5004 9.572 10.413L9.0265 7.23546L11.3385 4.98546L11.3775 4.94296C11.4332 4.87435 11.4697 4.79219 11.4834 4.70486C11.497 4.61753 11.4872 4.52815 11.455 4.44583C11.4229 4.3635 11.3695 4.29118 11.3002 4.23622C11.231 4.18126 11.1485 4.14563 11.061 4.13296L7.87101 3.66996L6.44501 0.779961C6.40374 0.696229 6.33986 0.625719 6.2606 0.576414C6.18134 0.527108 6.08985 0.500977 5.99651 0.500977C5.90316 0.500977 5.81167 0.527108 5.73241 0.576414C5.65315 0.625719 5.58927 0.696229 5.54801 0.779961L4.12151 3.66996Z" fill="#2B2B2B" />
                                </svg>
                                <div className="w-[168px] h-[2px] shrink-0 bg-[#B2B2B2]"></div>
                                <span className="text-[12px] text-[#2B2B2B] font-[400] leading-[12px] tracking-[-0.32px] w-[7px]">{fourStarRating}</span>
                            </div>

                            <div className="flex items-center gap-[8px] w-[231px] text-[#2B2B2B]">
                                <span className="text-[12px] text-[#2B2B2B] font-[400] leading-[12px] tracking-[-0.32px] w-[7px]">3</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                                    <path d="M4.12151 3.66996L0.931505 4.13246L0.875005 4.14396C0.789475 4.16667 0.711502 4.21167 0.649051 4.27436C0.5866 4.33706 0.541907 4.41521 0.519536 4.50082C0.497165 4.58644 0.497919 4.67647 0.521719 4.7617C0.545519 4.84693 0.591513 4.92432 0.655005 4.98596L2.96601 7.23546L2.42101 10.413L2.41451 10.468C2.40927 10.5564 2.42764 10.6447 2.46773 10.7237C2.50782 10.8027 2.5682 10.8697 2.64267 10.9177C2.71715 10.9657 2.80305 10.9931 2.89158 10.997C2.98011 11.0009 3.06809 10.9812 3.14651 10.94L5.99951 9.43996L8.846 10.94L8.896 10.963C8.97854 10.9955 9.06823 11.0054 9.15588 10.9918C9.24354 10.9782 9.326 10.9416 9.3948 10.8856C9.46361 10.8296 9.51628 10.7563 9.54742 10.6733C9.57856 10.5902 9.58705 10.5004 9.572 10.413L9.0265 7.23546L11.3385 4.98546L11.3775 4.94296C11.4332 4.87435 11.4697 4.79219 11.4834 4.70486C11.497 4.61753 11.4872 4.52815 11.455 4.44583C11.4229 4.3635 11.3695 4.29118 11.3002 4.23622C11.231 4.18126 11.1485 4.14563 11.061 4.13296L7.87101 3.66996L6.44501 0.779961C6.40374 0.696229 6.33986 0.625719 6.2606 0.576414C6.18134 0.527108 6.08985 0.500977 5.99651 0.500977C5.90316 0.500977 5.81167 0.527108 5.73241 0.576414C5.65315 0.625719 5.58927 0.696229 5.54801 0.779961L4.12151 3.66996Z" fill="#2B2B2B" />
                                </svg>
                                <div className="w-[168px] h-[2px] shrink-0 bg-[#B2B2B2]"></div>
                                <span className="text-[12px] text-[#2B2B2B] font-[400] leading-[12px] tracking-[-0.32px] w-[7px]">{threeStarRating}</span>
                            </div>

                            <div className="flex items-center gap-[8px] w-[231px] text-[#2B2B2B]">
                                <span className="text-[12px] text-[#2B2B2B] font-[400] leading-[12px] tracking-[-0.32px] w-[7px]">2</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                                    <path d="M4.12151 3.66996L0.931505 4.13246L0.875005 4.14396C0.789475 4.16667 0.711502 4.21167 0.649051 4.27436C0.5866 4.33706 0.541907 4.41521 0.519536 4.50082C0.497165 4.58644 0.497919 4.67647 0.521719 4.7617C0.545519 4.84693 0.591513 4.92432 0.655005 4.98596L2.96601 7.23546L2.42101 10.413L2.41451 10.468C2.40927 10.5564 2.42764 10.6447 2.46773 10.7237C2.50782 10.8027 2.5682 10.8697 2.64267 10.9177C2.71715 10.9657 2.80305 10.9931 2.89158 10.997C2.98011 11.0009 3.06809 10.9812 3.14651 10.94L5.99951 9.43996L8.846 10.94L8.896 10.963C8.97854 10.9955 9.06823 11.0054 9.15588 10.9918C9.24354 10.9782 9.326 10.9416 9.3948 10.8856C9.46361 10.8296 9.51628 10.7563 9.54742 10.6733C9.57856 10.5902 9.58705 10.5004 9.572 10.413L9.0265 7.23546L11.3385 4.98546L11.3775 4.94296C11.4332 4.87435 11.4697 4.79219 11.4834 4.70486C11.497 4.61753 11.4872 4.52815 11.455 4.44583C11.4229 4.3635 11.3695 4.29118 11.3002 4.23622C11.231 4.18126 11.1485 4.14563 11.061 4.13296L7.87101 3.66996L6.44501 0.779961C6.40374 0.696229 6.33986 0.625719 6.2606 0.576414C6.18134 0.527108 6.08985 0.500977 5.99651 0.500977C5.90316 0.500977 5.81167 0.527108 5.73241 0.576414C5.65315 0.625719 5.58927 0.696229 5.54801 0.779961L4.12151 3.66996Z" fill="#2B2B2B" />
                                </svg>
                                <div className="w-[168px] h-[2px] shrink-0 bg-[#B2B2B2]"></div>
                                <span className="text-[12px] text-[#2B2B2B] font-[400] leading-[12px] tracking-[-0.32px] w-[7px]">{twoStarRating}</span>
                            </div>

                            <div className="flex items-center gap-[8px] w-[231px] text-[#2B2B2B]">
                                <span className="text-[12px] text-[#2B2B2B] font-[400] leading-[12px] tracking-[-0.32px] w-[7px]">1</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                                    <path d="M4.12151 3.66996L0.931505 4.13246L0.875005 4.14396C0.789475 4.16667 0.711502 4.21167 0.649051 4.27436C0.5866 4.33706 0.541907 4.41521 0.519536 4.50082C0.497165 4.58644 0.497919 4.67647 0.521719 4.7617C0.545519 4.84693 0.591513 4.92432 0.655005 4.98596L2.96601 7.23546L2.42101 10.413L2.41451 10.468C2.40927 10.5564 2.42764 10.6447 2.46773 10.7237C2.50782 10.8027 2.5682 10.8697 2.64267 10.9177C2.71715 10.9657 2.80305 10.9931 2.89158 10.997C2.98011 11.0009 3.06809 10.9812 3.14651 10.94L5.99951 9.43996L8.846 10.94L8.896 10.963C8.97854 10.9955 9.06823 11.0054 9.15588 10.9918C9.24354 10.9782 9.326 10.9416 9.3948 10.8856C9.46361 10.8296 9.51628 10.7563 9.54742 10.6733C9.57856 10.5902 9.58705 10.5004 9.572 10.413L9.0265 7.23546L11.3385 4.98546L11.3775 4.94296C11.4332 4.87435 11.4697 4.79219 11.4834 4.70486C11.497 4.61753 11.4872 4.52815 11.455 4.44583C11.4229 4.3635 11.3695 4.29118 11.3002 4.23622C11.231 4.18126 11.1485 4.14563 11.061 4.13296L7.87101 3.66996L6.44501 0.779961C6.40374 0.696229 6.33986 0.625719 6.2606 0.576414C6.18134 0.527108 6.08985 0.500977 5.99651 0.500977C5.90316 0.500977 5.81167 0.527108 5.73241 0.576414C5.65315 0.625719 5.58927 0.696229 5.54801 0.779961L4.12151 3.66996Z" fill="#2B2B2B" />
                                </svg>
                                <div className="w-[168px] h-[2px] shrink-0 bg-[#B2B2B2]"></div>
                                <span className="text-[12px] text-[#2B2B2B] font-[400] leading-[12px] tracking-[-0.32px] w-[7px]">{oneStarRating}</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-[18px] flex w-full gap-[12px] items-center mb-[47px]">
                        <div className="w-full flex justify-between items-center flex-row gap-[24px] overflow-x-auto scrollbar-hide">
                            {reviews.length > 0 ? (
                                reviews.map((rev) => (
                                    <div
                                        key={rev.id}
                                        className="flex w-[309px] min-h-[120px] py-[8px] px-[16px] flex-col items-start gap-[8px] border-[0.5px] border-[#7D7D7D] rounded-[12px]"
                                    >
                                        <div className="flex justify-between items-end w-[277px]">
                                            <div className="flex items-center justify-start ">
                                                <h3 className="text-[12px] font-[400] leading-[12px] tracking-[-0.32px] text-[#2B2B2B]">{rev.userName}</h3>
                                                <li className="text-[#7D7D7D] text-[8px] leading-[8px] tracking-[-0.32px] px-[8px]">
                                                    {new Date(rev.updatedAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                                                </li>                                                </div>
                                            <div className="flex p-[4px] justify-center items-center gap-[4px] bg-[#008080] rounded-[4px]"><span className="text-[#F2F2F2] text-[12px] font-[400] leading-[12px] tracking-[-0.32px] text-center ">{rev.rating}/5</span></div>
                                        </div>
                                        <div className="w-[277px] h-[1px] bg-[#2B2B2B]"></div>
                                        <div className="w-[277px]">
                                            <p className="text-[#2B2B2B] leading-[12px] tracking-[-0.32px] text-[12px] font-[400]">
                                                {rev.data}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className='text-gray-500 mx-auto'>No reviews. Be the first to add one!</p>
                            )}
                        </div>
                    </div>
                    {/* Rating Popup */}
                    {isPopupOpen && (
                        <div className="fixed bottom-0 inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
                            <div className="relative slide-up w-full md:w-[400px] mx-auto h-[640px] rounded-t-[12px] bg-[#F9F9F9] p-[16px]">
                                <div className="flex justify-center items-start gap-[57px]">
                                    <h2 className="text-center text-[#2B2B2B] text-[20px] font-[500] leading-[24px] px-[40px]">{hotels.name}</h2>
                                    <Image priority src="/assets/svgs/Cancel-dark.svg" alt="cancel" width={24} height={24} onClick={togglePopup} className='absolute top-[20px] right-[20px]' />
                                </div>

                                <div className="inline-flex items-center gap-[12px] mt-[22px]">
                                    <Image priority src="/assets/svgs/Profile.svg" alt="cancel" width={32} height={32} />
                                    <h3 className="text-center text-[#2B2B2B] text-[16px] font-[500] tracking-[-0.32px] leading-[16px]">{userName}</h3>
                                </div>

                                <div className="mt-[24px] flex items-center justify-center gap-[16px]">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg
                                            key={star}
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="26"
                                            height="26"
                                            viewBox="0 0 26 26"
                                            fill="none"
                                            onClick={() => setReviewRating(star)}
                                            className="cursor-pointer"
                                        >
                                            <path
                                                d="M13.2378 1.92275L13 1.19098L12.7622 1.92275L10.1242 10.0418H1.58732H0.817901L1.44038 10.4941L8.34685 15.5119L5.70881 23.631L5.47105 24.3627L6.09352 23.9105L13 18.8926L19.9065 23.9105L20.529 24.3627L20.2912 23.631L17.6531 15.5119L24.5596 10.4941L25.1821 10.0418H24.4127H15.8758L13.2378 1.92275Z"
                                                fill={star <= reviewRating ? "#FFD700" : "none"}
                                                stroke="#7D7D7D"
                                                strokeWidth="0.5"
                                            />
                                        </svg>
                                    ))}
                                </div>

                                <div className="mt-[30px] inline-flex items-center gap-[16px]">
                                    <h3 className="text-center text-[#2B2B2B] text-[16px] font-[500] tracking-[-0.32px] leading-[16px]">Write your review</h3>
                                </div>

                                <div className="mt-[18px] flex items-start flex-col w-full gap-[8px] py-[24px] px-[16px] rounded-[12px] border-[1px] border-[#7D7D7D] bg-[#F5F5F5]">
                                    <textarea
                                        name="review"
                                        id="review"
                                        placeholder="Share details of your experience..."
                                        className="text-[12px] font-[400] leading-[21px] tracking-[-0.32px] text-[#7D7D7D] bg-[#F5F5F5] w-full focus:outline-none"
                                        rows={1}
                                        // value={review}
                                        onChange={(e) => setReview(e.target.value)}
                                    ></textarea>
                                </div>

                                <button onClick={handleReviewSubmit} type="submit" className="bg-[#EF6307] rounded-[12px] inline-flex py-[17px] w-full justify-center text-[#F2F2F2] text-[16px] font-[500] leading-[16px] mt-[36px]">Post</button>
                            </div>
                        </div>


                    )}


                    <style jsx>{`
                .slide-up {
                    position: fixed;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    transform: translateY(100%);
                    animation: slideUp 0.3s ease-out forwards;
                }

                @keyframes slideUp {
                    from {
                        transform: translateY(100%);
                    }
                    to {
                        transform: translateY(0);
                    }
                }
            `}</style>
                </div>


                <div className="z-[40] md:ml-[-16px] fixed bottom-0 left-0 md:left-auto w-full md:w-[400px] mx-auto flex justify-between items-center py-[10px] bg-[#F5F5F5] px-[16px]">
                    {/* Rating and Price */}
                    <div>
                        <div className="text-[20px] font-[700]">
                            ₹{hotels.priceForOne}
                            <span className="text-[#7D7D7D] text-base font-medium">/night</span>
                        </div>
                        <p className="text-[10px] text-[#7D7D7D] font-[400]">
                            + ₹ 570 taxes and fees
                        </p>
                    </div>
                    {/* Call Now Button */}
                    <div>
                        {hotels.contact ? (
                            <div>
                                <button
                                    onClick={() => {
                                        handleCallClick(hotels.contact)
                                    }}
                                    className="bg-[var(--primary-color)] text-white py-[12px] px-[24px] rounded-[12px] text-[20px] font-[500] flex items-center justify-center"
                                >
                                    {/* <FiPhoneCall className="text-[20px] mr-[13px]" /> */}
                                    <div className="relative w-[24px] h-[24px] mr-[13px]">
                                        {callIcons.map((src, index) => (
                                            <Image priority
                                                key={index}
                                                src={src}
                                                alt={`Call Icon ${index + 1}`}
                                                width={24}
                                                height={24}
                                                className={`absolute top-0 left-0 ${currentImage === index ? "block" : "hidden"}`}
                                            />
                                        ))}
                                    </div>

                                    Call Now
                                </button>
                            </div>
                        ) : (
                            <button
                                disabled
                                className="bg-[#c9c8c8] text-[#7D7D7D] py-[12px] px-[24px] rounded-[12px] text-[20px] font-[500] flex items-center justify-center cursor-not-allowed"
                            >
                                <FiPhoneCall className="text-[20px] mr-[13px]" />
                                Call Now
                            </button>
                        )}
                    </div>

                </div>

            </div >
        </div >
    );
};

export default HotelPage;

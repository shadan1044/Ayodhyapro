"use client";
import { FC, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { FaStar } from 'react-icons/fa';
import { RiCloseCircleLine } from "react-icons/ri";
import { PiUserCircleFill } from "react-icons/pi";
import { TbCameraPlus } from "react-icons/tb";
import { AiOutlineClose } from 'react-icons/ai';
import MasonryImageList from '../components';
import { useParams } from 'next/navigation';
import axios from "axios";
import { HiArrowLeft, HiOutlineShare } from "react-icons/hi";
import { IoShare } from "react-icons/io5";
import { FiMapPin } from "react-icons/fi";
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation'; // Import the useRouter hook

import { useGlobalState } from '@/context';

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


const LocationPage: FC = () => {
    const { id } = useParams(); // Get 'id' from the dynamic route
    const [activeTab, setActiveTab] = useState('photos');
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [showPopup, setShowPopup] = useState(false);
    const searchParams = useSearchParams();
    const params = new URLSearchParams(searchParams);
    const indexParam = params.get('index');
    const indexValue = indexParam ? parseInt(indexParam, 10) : 0;
    const [nearby, setNearby] = useState<Nearby | null>(null);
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


    const facilites = ['Drinking water facility available', 'Smoking not allowed', 'Alcohol consumption not allowed ']


    const handleBackClick = () => {
        window.history.back();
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



    const [selectedImages, setSelectedImages] = useState<File[]>([]);

    useEffect(() => {
        const fetchNearby = async () => {
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/nearby/get-one/${id}`);
                setNearby(response.data.data);
            } catch (error) {
                console.error("Error fetching restaurant:", error);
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
            fetchNearby();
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


    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        const imageFiles = files.filter((file) => file.type.startsWith('image/'));
        setSelectedImages((prevImages) => [...prevImages, ...imageFiles]);
    };

    const handleRemoveImage = (index: number) => {
        setSelectedImages((prevImages) => prevImages.filter((_, i) => i !== index));
    };

    if (isNaN(indexValue)) return <p>Invalid index provided.</p>;

    if (loading) {
        return <>
            {/* Header/Title Skeleton */}
            <Skeleton count={1} width={361} height={155} className="mx-[16px] mt-[68px] rounded-[8px]" />
            <Skeleton count={1} width={361} height={32} className="mx-[16px] mt-[18px] rounded-[8px]" />
            <Skeleton count={1} width={308} height={40} className="mx-[42px] mt-[24px] rounded-[8px]" />
            <div className='grid grid-cols-3 grid-rows-2 gap-[6px] h-[256px] w-[361px] mx-[16px] mt-[18px]'>
                <div className="col-start-1 row-start-1">
                    <Skeleton
                        count={1}
                        className="rounded-[8px] w-[125px] h-[125px]"
                    />
                </div>
                <div className="col-start-1 row-start-2">
                    <Skeleton
                        count={1}
                        className="rounded-[8px] w-[125px] h-[125px]"
                    />
                </div>
                <div className="col-start-2 row-start-1 col-span-2 row-span-2">
                    <Skeleton
                        count={1}
                        className="rounded-[8px] w-[230px] h-[256px]"
                    />
                </div>
            </div>

            <Skeleton count={1} width={361} height={120} className="mx-[16px] mt-[10px] rounded-[8px]" />

            <div className='grid grid-cols-2 gap-[6px] h-[400px] w-[361px] mx-[16px] mt-[2px]'>
                <div>
                    <Skeleton
                        count={1}
                        className="rounded-[8px] w-[170px] h-[150px]"
                    />
                </div>
                <div>
                    <Skeleton
                        count={1}
                        className="rounded-[8px] w-[170px] h-[150px]"
                    />
                </div>
                <div className="col-span-2">
                    <Skeleton
                        count={1}
                        className="rounded-[8px] w-full h-[230px]"
                    />
                </div>
            </div>
        </>;
    }

    if (!nearby) {
        return <div>Error: Nearby place not found</div>;
    }

    return (

        <div className="px-[16px] py-[16px] bg-[#f9f9f9]">
            <div className="flex items-center h-[24px] justify-between mb-[28px]">
                <HiArrowLeft className="w-[24px] h-[24px] z-50 text-[#0C0C0C]" onClick={handleBackClick} />
                <IoShare className="w-[24px] h-[24px] z-50 text-[#0C0C0C]" onClick={handleShareClick} />
            </div>
            {/* Location Info */}
            <div className="">
                <div className='flex justify-between items-start leading-[24px]'>
                    <div className='max-w-[315px]'>
                        <h1 className="text-[24px] font-[700] text-[#2B2B2B]">{nearby.name}</h1>
                    </div>
                    <div className="flex flex-col justify-center items-center bg-[#008080] rounded-[4px] w-[24px] h-[24px]">
                        <span className="text-[10px] font-[500] text-[#F2F2F2]">{nearby.rating}</span>
                    </div>
                </div>
                <p className="text-[#2B2B2B] min-w-[315px] tracking-[-0.32px] leading-[17px] text-[12px] font-[400] p-[4px] mt-[8px]">{nearby.distanceFromMandir} away from Shree Ramjanmbhumi Temple Ayodhya</p>

                <div className="mt-[19px] flex text-[14px] font-[400] justify-between items-center w-full text-sm">
                    <p className="text-[#7D7D7D]">Opens: <span className='text-[#2b2b2b] font-medium'>{nearby.openingTime}</span></p>
                    <span className='w-[1px] h-[16px] bg-[#2B2B2B]'></span>
                    <p className="text-[#7D7D7D]">Closes: <span className='text-[#2b2b2b] font-medium'>{nearby.closingTime}</span></p>
                </div>

                <div className="mt-4">
                    {facilites.map((rule, index) => (
                        <li className="text-[#7D7D7D] text-[10px] font-[400]" key={index}>{rule}</li>
                    ))}
                </div>

                <div className='flex justify-between items-center mt-[18px]'>
                    <div className='flex gap-[14px] items-center my-3 cursor-pointer' onClick={() => window.open(nearby.mapLink, '_blank')}>
                        {/* <Image priority src="/images/location1.jpg" alt="Location" width={50} height={50} /> */}
                        {/* <FiMapPin /> */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M12 20.5C12 20.5 6 13.5 6 9C6 5.68629 8.68629 3 12 3C15.3137 3 18 5.68629 18 9C18 13.5 12 20.5 12 20.5Z" stroke="#0C0C0C" stroke-width="2" stroke-linecap="round" />
                            <path d="M12 11.5C13.3807 11.5 14.5 10.3807 14.5 9C14.5 7.61929 13.3807 6.5 12 6.5C10.6193 6.5 9.5 7.61929 9.5 9C9.5 10.3807 10.6193 11.5 12 11.5Z" fill="#0C0C0C" />
                        </svg>
                        <p className="cursor-pointer text-[16px] font-[400] text-[#2B2B2B] tracking-[-0.32px]">Take me there</p>
                    </div>

                    <svg onClick={() => window.open(nearby.mapLink, '_blank')} xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                        <g clip-path="url(#clip0_4_4889)">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M2.00915 29.3236C4.35475 31.666 8.12435 31.666 15.6667 31.666C23.2091 31.666 26.9804 31.666 29.3228 29.322C31.6668 26.9812 31.6667 23.2084 31.6667 15.666C31.6667 8.12362 31.6668 4.35242 29.3228 2.00842C26.9819 -0.333984 23.2091 -0.333984 15.6667 -0.333984C8.12435 -0.333984 4.35315 -0.333984 2.00915 2.00842C-0.333252 4.35402 -0.333252 8.12362 -0.333252 15.666C-0.333252 23.2084 -0.333252 26.9812 2.00915 29.3236ZM23.5611 9.57802L17.9436 24.2436C17.4331 25.5716 15.5708 25.6148 15.174 24.3076L13.4827 18.7444C13.4191 18.5326 13.3039 18.34 13.1476 18.1836C12.9912 18.0272 12.7985 17.9121 12.5867 17.8484L7.02355 16.1572C5.71635 15.7604 5.75955 13.898 7.08755 13.3892L21.7532 7.76842C22.0062 7.66184 22.2853 7.63314 22.5548 7.68598C22.8242 7.73881 23.0718 7.87078 23.2659 8.06503C23.4599 8.25928 23.5917 8.50698 23.6443 8.77648C23.6969 9.04599 23.6679 9.32505 23.5611 9.57802Z" fill="#EF6307" />
                        </g>
                        <defs>
                            <clipPath id="clip0_4_4889">
                                <rect width="32" height="32" fill="white" />
                            </clipPath>
                        </defs>
                    </svg>

                    {/* <Image priority src="/images/location2.jpg" alt="Location" width={50} height={50} className="cursor-pointer" onClick={() => window.open(nearby.mapLink, '_blank')} /> */}
                </div>

                {/* Tabs */}
                <div className='flex justify-center items-center mt-[24px]'>
                    <button
                        onClick={() => setActiveTab('photos')}
                        className={` px-10 font-medium rounded-[8px] bg-none  mr-[32px] focus:outline-none outline-white h-[40px]
                    ${activeTab === 'photos' ? 'bg-[var(--primary-color)] text-[#F2F2F2] border-[var(--primary-color)]' : 'border-[#9A9A9A] text-[#2B2B2B]'}`}>
                        Photos
                    </button>
                    <span className='w-[2px] h-[38px] bg-black'></span>

                    <button
                        onClick={() => setActiveTab('reviews')}
                        className={` px-10 font-medium rounded-[8px] bg-none  ml-[32px] focus:outline-none outline-white h-[40px]
                    ${activeTab === 'reviews' ? 'bg-[var(--primary-color)] text-[#F2F2F2] border-[var(--primary-color)]' : 'border-[#9A9A9A] text-[#2B2B2B]'}`}>
                        Reviews
                    </button>
                </div>

                {/* Tab Content */}
                {activeTab === 'photos' && (
                    <MasonryImageList itemData={nearby.images} />
                )}

                {activeTab === 'reviews' && (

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
                            <div className="w-full flex justify-between items-center flex-col gap-[24px] overflow-x-auto scrollbar-hide">
                                {reviews.length > 0 ? (
                                    reviews.map((rev) => (
                                        <div
                                            key={rev.id}
                                            className="flex w-full mx-auto min-h-[120px] py-[8px] px-[16px] flex-col items-start gap-[8px] border-[0.5px] border-[#7D7D7D] rounded-[12px]"
                                        >
                                            <div className="flex justify-between items-end w-full">
                                                <div className="flex items-center justify-start ">
                                                    <h3 className="text-[12px] font-[400] leading-[12px] tracking-[-0.32px] text-[#2B2B2B]">{rev.userName}</h3>
                                                    <li className="text-[#7D7D7D] text-[8px] leading-[8px] tracking-[-0.32px] px-[8px]">
                                                        {new Date(rev.updatedAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                                                    </li>                                                </div>
                                                <div className="flex p-[4px] justify-center items-center gap-[4px] bg-[#008080] rounded-[4px]"><span className="text-[#F2F2F2] text-[12px] font-[400] leading-[12px] tracking-[-0.32px] text-center ">{rev.rating}/5</span></div>
                                            </div>
                                            <div className="w-full h-[1px] bg-[#2B2B2B]"></div>
                                            <div className="w-full">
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
                                <div className="relative slide-up w-full mx-auto md:w-[400px] h-[640px] rounded-t-[12px] bg-[#F9F9F9] p-[16px]">
                                    <div className="flex justify-center items-start gap-[57px]">
                                        <h2 className="text-center text-[#2B2B2B] text-[20px] font-[500] leading-[24px] px-[40px]">{nearby.name}</h2>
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
        `}
                        </style>
                    </div>
                )}




            </div>
        </div>
    );
};

export default LocationPage;

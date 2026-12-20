import Link from "next/link";
import { useState, useEffect } from "react";
import axios from "axios";
import Image from "next/image";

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

interface HotelCardProps {
    hotel: Hotel;
}



export default function HotelCard({ hotel }: HotelCardProps) {
    const [imageSrc, setImageSrc] = useState(hotel.images[0] || 'https://cfw43.rabbitloader.xyz/eyJjIjp0cnVlLCJoIjoic3VtZXNzaG1lbm9uYXNzb2NpYXRlcy5jb20iLCJ2IjoxNDUxMTUzMzAzLCJyIjoxLCJpIjoiZTgzY2U4NDgtNzJhNS00YTVmLWJiMDctNTc3ZDM0ZGY1YjAwIn0/wp-content/uploads/2020/10/talli-turmeric-banner-2.jpg');

    const price = hotel.priceForOne !== null
        ? parseInt(String(hotel.priceForOne), 10) + 1000
        : "Not Available";

    const textLines = [
        `${hotel.distanceFromTemple} Km away from Shree Ramjanmbhumi Temple Ayodhya`,
        `${hotel.distanceFromAirport} Km away from Airport`,
        `${hotel.distanceFromCC} Km away from City centre`,
    ];

    const [currentLineIndex, setCurrentLineIndex] = useState(0);

    // useEffect(() => {
    //     const interval = setInterval(() => {
    //         setCurrentLineIndex((prevIndex) => (prevIndex + 1) % textLines.length);
    //     }, 3000); // Change text every 3 seconds
    //     return () => clearInterval(interval);
    // }, [textLines.length]);

    // Truncate name to 20 characters with "..." if it exceeds the limit
    const truncateText = (text: string, charLimit: number) => {
        if (text.length > charLimit) {
            return text.slice(0, charLimit) + "..."; // Show first 18 characters + "..."
        }
        return text; // Show full name if within the limit
    };

    useEffect(() => {
        setImageSrc(hotel.images[0] || 'https://cfw43.rabbitloader.xyz/eyJjIjp0cnVlLCJoIjoic3VtZXNzaG1lbm9uYXNzb2NpYXRlcy5jb20iLCJ2IjoxNDUxMTUzMzAzLCJyIjoxLCJpIjoiZTgzY2U4NDgtNzJhNS00YTVmLWJiMDctNTc3ZDM0ZGY1YjAwIn0/wp-content/uploads/2020/10/talli-turmeric-banner-2.jpg');
    }, [hotel.images]);

    const handleError = () => {
        setImageSrc('https://cfw43.rabbitloader.xyz/eyJjIjp0cnVlLCJoIjoic3VtZXNzaG1lbm9uYXNzb2NpYXRlcy5jb20iLCJ2IjoxNDUxMTUzMzAzLCJyIjoxLCJpIjoiZTgzY2U4NDgtNzJhNS00YTVmLWJiMDctNTc3ZDM0ZGY1YjAwIn0/wp-content/uploads/2020/10/talli-turmeric-banner-2.jpg'); // Fallback to dummy image on error
    };

    return (
        <Link
            href={{
                pathname: `/hotels/${hotel.id}`,
            }}
        >
            <div
                className="bg-[#F5F5F5] shadow-[0px_113px_32px_0px_rgba(0,0,0,0),0px_72px_29px_0px_rgba(0,0,0,0.01),0px_41px_24px_0px_rgba(0,0,0,0.03),0px_18px_18px_0px_rgba(0,0,0,0.05),0px_5px_10px_0px_rgba(0,0,0,0.06)] rounded-[12px] overflow-hidden w-full h-[230px]"
            >
                <Image priority
                    src={imageSrc || '/assets/jpgs/hotel.jpg'}
                    alt={hotel.name}
                    className=" object-cover w-full h-[130px]"
                    width={361}
                    height={130}
                    onError={handleError}
                />
                <div className="flex flex-col">
                    <div className="flex py-[12px] px-[8px] justify-between items-center w-full">
                        <div className="flex justify-between items-start flex-col w-[215px] gap-[12px]">
                            <div>
                                <h3 className="text-[16px] font-[700] tracking-[-0.32px] leading-[16px] text-[#2B2B2B]"> {truncateText(hotel.name, 18)}</h3>
                                {/* <p className="mt-1 text-[10px] text-[#7D7D7D] tracking-[-0.12px] leading-[10px]">4-star hotel in Ayodhya</p> */}
                            </div>
                            <style jsx>{`
        .dynamic-text {
          position: relative;
          height:34px;
          width:100%;
        //   overflow: hidden;
          margin-left: 5px;
        }

        .dynamic-text span {
          position: absolute;
          top:0px;
          width: 100%;
          opacity: 0;
          animation: fadeIn 9s infinite; /* Total duration for all lines (3 x 6s) */
        }

        .dynamic-text span:nth-child(1) {
          animation-delay: 0s; /* First line starts immediately */
        }

        .dynamic-text span:nth-child(2) {
          animation-delay: 3s; /* Second line starts after 6 seconds */
        }

        .dynamic-text span:nth-child(3) {
          animation-delay: 6s; /* Third line starts after 12 seconds */
        }

        @keyframes fadeIn {
          0%, 5% {
            opacity: 0;
          }
          10%, 40% {
            opacity: 1; /* Fully visible */
          }
          45%, 100% {
            opacity: 0; /* Fade out */
          }
        }
      `}</style>

                            <div className="dynamic-text p-[4px] inline-flex items-center justify-center gap-[4px]">
                                {textLines.map((line, index) => (
                                    <span
                                        key={index}
                                        style={{
                                            opacity: currentLineIndex === index ? 1 : 0, // Make only the current line visible
                                            transform: currentLineIndex === index ? "translateY(0)" : "translateY(50%)",
                                            transition: "opacity 0.1s ease-in-out, transform 0.1s ease-in-out",
                                        }}
                                        className="text-[12px] font-[400] tracking-[-0.32px] leading-[17px] text-[#2B2B2B]"
                                    >
                                        {line}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col justify-between items-start gap-[22px]">
                            <div className="flex justify-center items-center gap-[4px]">
                                <div className="flex justify-center items-center rounded-[4px] h-[20px] w-[20px] bg-[#008080]">
                                    <span className="text-[10px] font-[500] tracking-[-0.32px] leading-[22px] text-[#F2F2F2]">{hotel.ratings}</span>
                                </div>
                                <span className=" text-[8px] font-[400] tracking-[-0.32px] leading-[8px] text-[#2B2B2B]">({Math.floor(Math.random() * (30 - 5 + 1)) + 5} Ratings)</span>
                            </div>
                            <div className="flex flex-col justify-start gap-[4px] items-start">
                                <p className="flex justify-start items-center text-[12px] tracking-[-0.32px] leading-[12px] line-through text-[#7D7D7D] font-[700] decoration-[#EF6307]">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                                        <path d="M9 2.5H3.5H5C5.53043 2.5 6.03914 2.71071 6.41421 3.08579C6.78929 3.46086 7 3.96957 7 4.5C7 5.03043 6.78929 5.53914 6.41421 5.91421C6.03914 6.28929 5.53043 6.5 5 6.5H3.5L6.5 9.5M3.5 4.5H9" stroke="#7D7D7D" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                    {price}
                                </p>
                                <p className="flex justify-start items-center text-[16px] tracking-[-0.32px] leading-[22px] text-[#2B2B2B] font-bold">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M12.0001 3.33325H4.66675H6.66675C7.37399 3.33325 8.05227 3.6142 8.55237 4.1143C9.05246 4.6144 9.33341 5.29267 9.33341 5.99992C9.33341 6.70716 9.05246 7.38544 8.55237 7.88554C8.05227 8.38563 7.37399 8.66658 6.66675 8.66658H4.66675L8.66675 12.6666M4.66675 5.99992H12.0001" stroke="#2B2B2B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                    {hotel.priceForOne}
                                    <span className="text-[#7D7D7D] font-[400]">/</span><span className="text-[#7D7D7D] font-[400] text-[10px]">night</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}

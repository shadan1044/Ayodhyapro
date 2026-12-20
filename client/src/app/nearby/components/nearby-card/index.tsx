import Link from "next/link";
import { useState, useEffect } from "react";
import axios from "axios";
import Image from "next/image";
import { HiArrowRight } from "react-icons/hi";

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

interface NearbyCardProps {
    nearby: Nearby;
}

export default function NearbyCard({ nearby }: NearbyCardProps) {
    const [imageSrc, setImageSrc] = useState(nearby.images[0] || 'https://cfw43.rabbitloader.xyz/eyJjIjp0cnVlLCJoIjoic3VtZXNzaG1lbm9uYXNzb2NpYXRlcy5jb20iLCJ2IjoxNDUxMTUzMzAzLCJyIjoxLCJpIjoiZTgzY2U4NDgtNzJhNS00YTVmLWJiMDctNTc3ZDM0ZGY1YjAwIn0/wp-content/uploads/2020/10/talli-turmeric-banner-2.jpg');

    useEffect(() => {
        setImageSrc(nearby.images[0] || 'https://cfw43.rabbitloader.xyz/eyJjIjp0cnVlLCJoIjoic3VtZXNzaG1lbm9uYXNzb2NpYXRlcy5jb20iLCJ2IjoxNDUxMTUzMzAzLCJyIjoxLCJpIjoiZTgzY2U4NDgtNzJhNS00YTVmLWJiMDctNTc3ZDM0ZGY1YjAwIn0/wp-content/uploads/2020/10/talli-turmeric-banner-2.jpg');
    }, [nearby]);

    return (
        <Link
            href={{
                pathname: `/nearby/${nearby.id}`,
            }}
        >
            <div
                key={nearby.id}
                className="relative bg-gray-500 rounded-[12px] overflow-hidden shadow-lg min-h-[200px] p2 px-6"
                style={{
                    backgroundImage: `url(${imageSrc})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div
                    className="absolute bottom-0 left-0 w-full px-[24px] py-[8px] "
                    style={{
                        background: 'linear-gradient(to top, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0))',
                    }}
                >
                    <h1 className="text-[24px] font-[700] text-[#f2f2f2] max-w-[250px] leading-[24px] tracking-[-0.32px] truncate">
                        {nearby.name}
                    </h1>
                    <p className="text-[10px] min-w-[178px] font-[400] text-[#B5B5B5] leading-tight tracking-[-0.32px]">
                        {nearby.distanceFromMandir} away from Shree Ramjanmbhumi
                        <br />
                        Temple Ayodhya
                    </p>
                </div>
                <svg
                    className="absolute bottom-8 right-4 text-[#f5f5f5]"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <g id="rivet-icons:arrow-right">
                        <path id="Vector" d="M1.5 10.4998H17.766L11.6055 3.21876L13.8945 1.28076L22.965 11.9998L13.8945 22.7188L11.6055 20.7808L17.766 13.4998H1.5V10.4998Z" fill="currentColor" />
                    </g>
                </svg>
            </div>
        </Link>
    );
}
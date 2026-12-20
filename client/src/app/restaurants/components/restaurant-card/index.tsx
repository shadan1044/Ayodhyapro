import Link from "next/link";
import { useState, useEffect } from "react";
import axios from "axios";
import Image from "next/image";

interface Restaurant {
    id: string;
    name: string;
    ratings: number;
    priceForOne: string;
    contact: string;
    location: string | null; // Since location can be null
    foodType: string;
    cuisines: string | null; // Cuisines can also be null
    openingTime: string;
    closingTime: string;
    mapLink: string;
    images: string[]; // Array of image URLs for the restaurant
    menuImages: string[]; // Array of image URLs for the menu
    createdAt: string; // Dates are in ISO format strings
    updatedAt: string;
}

interface RestaurantCardProps {
    restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
    const [imageSrc, setImageSrc] = useState(restaurant.images[0] || 'https://cfw43.rabbitloader.xyz/eyJjIjp0cnVlLCJoIjoic3VtZXNzaG1lbm9uYXNzb2NpYXRlcy5jb20iLCJ2IjoxNDUxMTUzMzAzLCJyIjoxLCJpIjoiZTgzY2U4NDgtNzJhNS00YTVmLWJiMDctNTc3ZDM0ZGY1YjAwIn0/wp-content/uploads/2020/10/talli-turmeric-banner-2.jpg');


    useEffect(() => {
        setImageSrc(restaurant.images[0] || 'https://cfw43.rabbitloader.xyz/eyJjIjp0cnVlLCJoIjoic3VtZXNzaG1lbm9uYXNzb2NpYXRlcy5jb20iLCJ2IjoxNDUxMTUzMzAzLCJyIjoxLCJpIjoiZTgzY2U4NDgtNzJhNS00YTVmLWJiMDctNTc3ZDM0ZGY1YjAwIn0/wp-content/uploads/2020/10/talli-turmeric-banner-2.jpg');
    }, [restaurant.images]);

    const handleError = () => {
        setImageSrc('https://cfw43.rabbitloader.xyz/eyJjIjp0cnVlLCJoIjoic3VtZXNzaG1lbm9uYXNzb2NpYXRlcy5jb20iLCJ2IjoxNDUxMTUzMzAzLCJyIjoxLCJpIjoiZTgzY2U4NDgtNzJhNS00YTVmLWJiMDctNTc3ZDM0ZGY1YjAwIn0/wp-content/uploads/2020/10/talli-turmeric-banner-2.jpg'); // Fallback to dummy image on error
    };


    const cuisinesArray = restaurant.cuisines ? restaurant.cuisines.split(",") : [];
    return (
        <Link
            href={{
                pathname: `/restaurants/${restaurant.id}`,
            }}
        >
            <div
                className="bg-[#F5F5F5] min-h-[206px] flex flex-col gap-[8px] rounded-[20px] overflow-hidden p-[8px] shadow-[0px_113px_32px_rgba(0,0,0,0.00),0px_72px_29px_rgba(0,0,0,0.01),0px_41px_24px_rgba(0,0,0,0.03),0px_18px_18px_rgba(0,0,0,0.05),0px_5px_10px_rgba(0,0,0,0.06)]"
            >

                <div className="w-full">
                    <Image priority
                        src={imageSrc}
                        alt={restaurant.name}
                        className="w-full object-cover max-h-[120px] rounded-[12px]"
                        width={345}
                        height={120}
                        onError={handleError} // Call handleError if there's an error loading the image
                    />
                </div>
                <div className="flex w-full flex-col">
                    <div className="flex justify-between items-center w-full">
                        <div className="flex w-full justify-between items-start">
                            <div className="text-[#2B2B2B] text-[16px] font-[700] max-w-[75%]">{restaurant.name}</div>
                            <div className="bg-[#008080] rounded-[4px] size-[20px] flex justify-center items-center">
                                <span className="text-[#F2F2F2] text-[10px] font-[500] tracking-[-0.32px]">
                                    {restaurant.ratings}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-between items-start mt-[14px]">
                        <div className="grid grid-cols-2 gap-y-[4px] max-w-[160px]">
                            {cuisinesArray.map((cuisine, index) => (
                                <div key={index} className="flex items-center justify-start gap-[4px] text-[12px] text-[#7D7D7D] font-[400] leading-none">
                                    <div className="h-[12px] flex items-center text-[30px] leading-none">&#183;</div>
                                    {cuisine}
                                </div>
                            ))}
                        </div>
                        <div className="text-[#7D7D7D] text-[12px] font-[400] tracking-[-0.32px]">{restaurant.priceForOne} for one</div>
                    </div>
                </div>
            </div>
        </Link>
    );
}

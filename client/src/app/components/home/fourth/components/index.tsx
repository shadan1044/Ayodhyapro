// components/AutoSlider.js
"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import { Pagination, Autoplay } from 'swiper/modules';

const AutoSlider = () => {
    const slides = [
        { id: 1, imageUrl: '/assets/jpgs/hotel.jpg', altText: 'Image 1' },
        { id: 2, imageUrl: '/assets/jpgs/hotel.jpg', altText: 'Image 2' },
        { id: 3, imageUrl: '/assets/jpgs/hotel.jpg', altText: 'Image 3' },
        { id: 4, imageUrl: '/assets/jpgs/hotel.jpg', altText: 'Image 4' }
    ];

    return (
        <div className="w-full max-w-[600px] mx-auto overflow-hidden">
            <Swiper
                modules={[Pagination, Autoplay]}
                pagination={{ clickable: true, el: '.swiper-pagination' }}
                autoplay={{ delay: 3000 }}
                loop={true}
                className="rounded-3xl overflow-hidden"
                style={{
                    // Adjusting space for pagination below the image
                    paddingBottom: '2rem'
                }}
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        <div
                            className="w-full h-[140px] bg-cover bg-center rounded-[12px] overflow-hidden bg-gray-300"
                            style={{ backgroundImage: `url(${slide.imageUrl})` }}
                            aria-label={slide.altText}
                        ></div>
                    </SwiperSlide>
                ))}
                {/* Pagination goes here */}
                <div className="swiper-pagination !static mt-[8px]"></div>
            </Swiper>

            {/* Custom style for pagination */}
            <style jsx global>{`
                .swiper-pagination-bullets {
                    bottom: 10px; /* Position below the slider */
                }
                .swiper-pagination-bullet {
                    background-color: #000; /* Customize dot color */
                    opacity: 0.6; /* Adjust dot opacity */
                }
                .swiper-pagination-bullet-active {
                    background-color: #EF6307; /* Color for active dot */
                }
            `}</style>
        </div>
    );
};

export default AutoSlider;

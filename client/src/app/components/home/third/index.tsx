"use client";
import React, { useState, useEffect, useRef } from "react";
import Calendar from "../../calender"; 
import axios from "axios";
import Link from "next/link";

interface Event {
  id: string;
  title: string;
  slug: string;
  html: string;
  feature_image: string | null;
  published_at: string;
  tags: { id: string; name: string; url: string }[];
  primary_tag: { id: string; name: string; url: string };
  url: string;
  excerpt: string;
}

export default function Third() {
  const [eventsData, setEventsData] = useState<Event[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch events data from the API
  useEffect(() => {
    const fetchEventsData = async () => {
      try {
        const response = await axios.get<{ success: boolean; data: Event[] }>(
          `${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/ghost/event-all`
        );
        setEventsData(response.data.data);
      } catch (err: unknown) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch events data"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEventsData();
  }, []);

  // Horizontal auto-scrolling effect for the events container
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    // Only start auto-scrolling if the container actually has overflow
    if (scrollContainer.scrollWidth <= scrollContainer.clientWidth) return;

    const scrollAmount = 1; // Adjust this value to control the speed
    const scrollInterval = 50; // Adjust this value to control the interval

    let intervalId: number;

    const startScrolling = () => {
      intervalId = window.setInterval(() => {
        if (
          scrollContainer.scrollLeft + scrollContainer.clientWidth >=
          scrollContainer.scrollWidth
        ) {
          scrollContainer.scrollLeft = 0;
        } else {
          scrollContainer.scrollLeft += scrollAmount;
        }
      }, scrollInterval);

      const stopScrolling = () => clearInterval(intervalId);

      // Stop scrolling on user interactions
      scrollContainer.addEventListener("mousedown", stopScrolling);
      scrollContainer.addEventListener("touchstart", stopScrolling);
      scrollContainer.addEventListener("wheel", stopScrolling);

      // Cleanup function for this effect
      return () => {
        clearInterval(intervalId);
        scrollContainer.removeEventListener("mousedown", stopScrolling);
        scrollContainer.removeEventListener("touchstart", stopScrolling);
        scrollContainer.removeEventListener("wheel", stopScrolling);
      };
    };

    // Start auto-scrolling after a 2-second delay
    const timeoutId = window.setTimeout(() => {
      startScrolling();
    }, 2000);

    // Cleanup the timeout and interval on unmount or dependency change
    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [eventsData]); // Re-run this effect when eventsData changes

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="mb-[35px]">
      <h2 className="font-[700] text-[16px] mb-[8px] tracking-[-0.32px] leading-none">
        Event Calendar
      </h2>
      <Calendar />
      {/* Horizontal Scrollable Container */}
      <div
        ref={scrollContainerRef}
        className="w-full overflow-x-auto flex space-x-4 py-1 scrollbar-hide"
      >
        {eventsData.map((event) => (
          <Link
          href={`/events/event/${event.id}`}
            key={event.id}
            className="bg-[var(--primary-color)] rounded-[16px] min-w-[331px] py-[12px] px-[16px] flex items-center space-x-4"
          >
            <div className="bg-[#f5f5f5] text-[var(--primary-color)] text-[10px] font-[300] rounded-[12px] flex items-center justify-center w-[40px] h-[40px]">
              {new Date(event.published_at)
                .toLocaleTimeString("en-US", {
                  hour: "numeric",
                  hour12: true,
                  timeZone: "UTC",
                })
                .toUpperCase()}
            </div>
            <div>
              <h3 className="text-[#f2f2f2] text-[16px] font-[500] tracking-[-0.32px] leading-none">
                {event.title}
              </h3>
              <hr className="w-[220px] my-[8px] h-[1px]" />
              <p className="text-[#f2f2f2] text-[12px] font-[400] md:text-sm tracking-[-0.32px] leading-none">
                {event.excerpt}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

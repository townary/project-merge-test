import React from "react";
import eventsImage from "../assets/events-wine.png";
import eventDp from "../assets/EventDp.png";

import {
  HiOutlineChatAlt2,
  HiOutlinePhone,
  HiOutlineShare,
} from "react-icons/hi";
import { FaPlus } from "react-icons/fa";
import { FiMapPin, FiCalendar, FiClock, FiLock } from "react-icons/fi";

const EVENTS = [
    {
      tag: "Musical Event",
      img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1000&q=80",
    },
    {
      tag: "Live Event",
      img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000&q=80",
    },
    {
      tag: "Wine Tasting",
      img: "https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?w=1000&q=80",
    },
    {
      tag: "Meetup",
      img: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?w=1000&q=80",
    },
  ];
  

const EventCard: React.FC<{ tag: string; img: string }> = ({ tag, img }) => (
  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
    <div className="relative">
      <img src={img} alt={tag} className="h-56 w-full rounded-t-2xl object-cover" />
      {/* tag chip */}
      <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-1 text-xs font-medium shadow">
        {tag}
      </span>
      {/* lock */}
      <span className="absolute right-3 top-3 rounded-full bg-black/50 p-1 text-white">
        <FiLock size={14} />
      </span>
      {/* carousel dots on image */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={`h-1.5 w-1.5 rounded-full ${i === 2 ? "bg-white" : "bg-white/60"}`}
          />
        ))}
      </div>
    </div>

    <div className="p-4">
      <h3 className="truncate text-[15px] font-semibold leading-tight">
        Sunday Groove 07.16
      </h3>

      <div className="mt-2 space-y-1 text-sm text-gray-700">
        <div className="flex items-center gap-2">
          <FiMapPin className="shrink-0 text-blue-600" /> 102 E tempor, Bloomington, IN 47408
        </div>
        <div className="flex items-center gap-2">
          <FiCalendar className="shrink-0 text-blue-600" /> Jan 15–Jan 20
        </div>
        <div className="flex items-center gap-2">
          <FiClock className="shrink-0 text-blue-600" /> 7:00 PM – 11:00 PM
        </div>
      </div>
    </div>
  </div>
);

const EventsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#f7f8fa]">
      {/* Cover with inline logo + title chip */}
      <div className="relative">
        <img
            src={eventsImage}
            alt=""
            className="h-64 w-full rounded-2xl object-cover"
        />
        <div className="absolute left-0 bottom-0 flex items-center ml-20">
            <span className="rounded-md px-3 py-1 mb-3 text-xl font-bold text-white">
                The Wine Bistro
            </span>

        </div>
        {/* half inside the image, half outside */}
        <div className="absolute left-2 bottom-2 translate-y-1/2 z-10 flex items-center gap-4">
            <img
            src={eventDp}
            alt=""
            className="h-20 w-20 rounded-xl border-4 border-white object-cover shadow-md"
            />
            {/* <span className="rounded-md bg-black/10 px-3 py-1 text-xl font-semibold text-black backdrop-blur">
            The Wine Bistro
            </span> */}
        </div>
        </div>


      {/* Meta row + actions (one line, like Figma) */}
      <div className="container mx-auto mt-1 flex flex-wrap items-center gap-1 px-4 ml-20">
        <div className="flex flex-wrap items-center gap-1 text-sm text-gray-700">
          <span className="inline-flex items-center">🍽️ Restaurant</span>
          <span>•</span>
          <span>Contemporary American</span>
          <span>•</span>
          <span className="inline-flex items-center gap-1 text-green-600">
            <span className="inline-block h-2 w-2 rounded-full bg-green-600" /> Open
          </span>
          <span>•</span>
          <span className="font-medium">4.6</span>
          <span className="text-yellow-500">★★★★★</span>
          <a href="#" className="underline">698 reviews</a>
        </div>

        <div className="mt-3 ml-44 flex flex-wrap gap-1">
          <button className="flex h-10 items-center gap-1 rounded-md bg-blue-600 px-4 text-sm font-semibold text-white">
            <FaPlus size={14} /> Follow
          </button>
          <button className="flex h-10 items-center gap-1 rounded-md border border-blue-600 bg-white px-4 text-sm font-semibold text-blue-600">
            <HiOutlineChatAlt2 size={18} className="text-purple-500" /> Chat
          </button>
          <button className="flex h-10 items-center gap-1 rounded-md border border-blue-600 bg-white px-4 text-sm font-semibold text-blue-600">
            <HiOutlinePhone size={18} /> Call
          </button>
          <button className="flex h-10 items-center gap-1 rounded-md border border-blue-600 bg-white px-4 text-sm font-semibold text-blue-600">
            <HiOutlineShare size={18} /> Share
          </button>
        </div>
      </div>

      {/* Tabs pill bar */}
      <div className="container mx-auto mt-5 px-4">
        <div className="flex justify-center">
          <div className="flex flex-wrap items-center gap-1 rounded-full bg-gray-100 px-3 py-2">
            {[
              "Home",
              "Events",
              "Jobs",
              "News",
              "Projects",
              "Invite",
              "Subscription",
              "Members",
            ].map((t) => (
              <button
                key={t}
                className={`h-8 rounded-full px-3 text-sm font-medium leading-none ${
                  t === "Events"
                    ? "bg-white text-blue-600 shadow"
                    : "text-gray-700 hover:text-gray-900"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>
        {/* Event Grid */}
        <div className="container mx-auto mt-6 px-4 pb-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {EVENTS.map((e) => (
            <EventCard key={e.tag} tag={e.tag} img={e.img} />
            ))}
        </div>
        </div>

    </div>
  );
};

export default EventsPage;

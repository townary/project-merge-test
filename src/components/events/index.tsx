import React, { useRef, useState } from "react";
import {
  FiChevronRight,
  FiChevronLeft,
  FiSearch,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiLock,
  FiHeart,
} from "react-icons/fi";
import ImageEvent from "@/assets/events/imageEvents.png";

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState<
    | "Home"
    | "Events"
    | "Jobs"
    | "News"
    | "Projects"
    | "Invite"
    | "Subscription"
    | "Members"
  >("Home");

  const navItems = [
    "Home",
    "Events",
    "Jobs",
    "News",
    "Projects",
    "Invite",
    "Subscription",
    "Members",
    "Home",
    "Events",
    "Jobs",
    "News",
  ] as const;

  const scrollRef = useRef<HTMLDivElement>(null);

  const Events = ["Create Events", "My Events", "Interested Events", "Invited"];

  const EVENTS = [
    {
      title: "Alex Miller @Jackson Live & Event Alex Miller @Jackson...",
      date: "Tomorrow",
      time: "7:30 PM",
      location: "Fiserv Forum",
      price: "Free",
      img: ImageEvent,
    },
    {
      title: "Alex Miller @Jackson Live & Event Alex Miller @Jackson...",
      date: "Tomorrow",
      time: "7:30 PM",
      location: "Fiserv Forum",
      price: "$20.00",
      img: ImageEvent,
    },
    {
      title: "Alex Miller @Jackson Live & Event Alex Miller @Jackson...",
      date: "Tomorrow",
      time: "7:30 PM",
      location: "Fiserv Forum",
      price: "$10.00",
      img: ImageEvent,
    },
    {
      title: "Alex Miller @Jackson Live & Event Alex Miller @Jackson...",
      date: "Tomorrow",
      time: "7:30 PM",
      location: "Fiserv Forum",
      price: "Free",
      img: ImageEvent,
    },
    {
      title: "Alex Miller @Jackson Live & Event Alex Miller @Jackson...",
      date: "Tomorrow",
      time: "7:30 PM",
      location: "Fiserv Forum",
      price: "$20.00",
      img: ImageEvent,
    },
  ];



    const POPULAREVENTS = [
    {
      title: "Alex Miller @Jackson Live & Event Alex Miller @Jackson...",
      date: "Tomorrow",
      time: "7:30 PM",
      location: "Fiserv Forum",
      price: "Free",
      img: ImageEvent,
    },
    {
      title: "Alex Miller @Jackson Live & Event Alex Miller @Jackson...",
      date: "Tomorrow",
      time: "7:30 PM",
      location: "Fiserv Forum",
      price: "$20.00",
      img: ImageEvent,
    },
    {
      title: "Alex Miller @Jackson Live & Event Alex Miller @Jackson...",
      date: "Tomorrow",
      time: "7:30 PM",
      location: "Fiserv Forum",
      price: "$10.00",
      img: ImageEvent,
    },
    {
      title: "Alex Miller @Jackson Live & Event Alex Miller @Jackson...",
      date: "Tomorrow",
      time: "7:30 PM",
      location: "Fiserv Forum",
      price: "Free",
      img: ImageEvent,
    },
    {
      title: "Alex Miller @Jackson Live & Event Alex Miller @Jackson...",
      date: "Tomorrow",
      time: "7:30 PM",
      location: "Fiserv Forum",
      price: "$20.00",
      img: ImageEvent,
    },
  ];

  const handleTabChange = (
    tabName:
      | "Home"
      | "Events"
      | "Jobs"
      | "News"
      | "Projects"
      | "Invite"
      | "Subscription"
      | "Members"
  ) => {
    setActiveTab(tabName);
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -150 : 150,
        behavior: "smooth",
      });
    }
  };


const EventCard: React.FC<{
  title: string;
  date: string;
  time: string;
  location: string;
  price: string;
  img: string;
}> = ({ title, date, time, location, price, img }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-md transition">
      {/* Image + heart */}
      <div className="relative">
        <img
          src={img}
          alt={title}
          className="h-48 w-full object-cover rounded-t-lg"
        />
        <button
          onClick={() => setLiked(!liked)}
          className="absolute right-3 top-3 rounded-full bg-white/80 p-1.5 shadow hover:bg-white"
        >
          <FiHeart
            size={20}
            className={liked ? "text-red-500 fill-red-500" : "text-gray-700"}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-3">
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">
          {title}
        </h3>

        {/* Date • Time • Location in one row */}
        <div className="mt-2 flex items-center gap-2 text-xs text-gray-600 flex-wrap">
          <span className="flex items-center gap-1">
            <FiCalendar className="text-blue-600" size={14} /> {date}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <FiClock className="text-blue-600" size={14} /> {time}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <FiMapPin className="text-blue-600" size={14} /> {location}
          </span>
        </div>

        {/* Price + Join button */}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm font-medium text-gray-900">{price}</span>
          <button className="rounded-none border border-blue-600 bg-white px-3 py-1 text-sm font-medium text-blue-600 hover:bg-blue-50">
            Join
          </button>
        </div>
      </div>
    </div>
  );
};



  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 bg-white">
      <div className="space-y-0 sticky top-0 col-span-3">
        <div className="container mx-auto mt-0 px-4">
          <div className="flex justify-center items-center">
            {/* Left Scroll Button */}
            <button
              onClick={() => scroll("left")}
              className="h-5 w-5 flex items-center justify-center rounded-full mx-2 border border-blue-600 bg-white text-blue-600 hover:text-blue-500"
            >
              <FiChevronLeft size={18} />
            </button>

            {/* Scrollable Nav */}
            <div
              ref={scrollRef}
              className="flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar max-w-full"
            >
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => handleTabChange(item)}
                  className={`h-7 rounded-full px-4 text-sm font-medium leading-none whitespace-nowrap border ${
                    activeTab === item
                      ? "bg-white text-blue-600 border-blue-600"
                      : "text-gray-700 border-gray-300 hover:text-gray-900"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Right Scroll Button */}
            <button
              onClick={() => scroll("right")}
              className="h-5 w-5 flex items-center justify-center rounded-full mx-2 border border-blue-600 bg-white text-blue-600 hover:text-blue-500"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="bg-white border-b border-[#D8DCE0]">
          <div className="container  px-4 mx-6">
            <div className="flex items-center justify-start gap-6 py-5">
              {Events.map((item) => (
                <p
                  key={item}
                  className="text-md font-medium text-gray-400 hover:text-gray-900 cursor-pointer"
                >
                  {item}
                </p>
              ))}

              {/* Search icon */}
              <p className="text-gray-400 hover:text-gray-900 cursor-pointer">
                <FiSearch size={20} className="text-gray-400" />
              </p>
            </div>
          </div>
        </div>

        <div className="mx-2 py-6 border-b border-[#D8DCE0]">
          <h1 className="text-2xl font-bold text-gray-900 my-4">Featured</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {EVENTS.map((e) => (
              <EventCard key={e.title} {...e} />
            ))}
          </div>
        </div>


          <div className="mx-2">
          <h1 className="text-2xl font-bold text-gray-900 my-4">Popular This Weekend</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {POPULAREVENTS.map((e) => (
              <EventCard key={e.title} {...e} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

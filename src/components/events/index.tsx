import React, { useRef, useState } from "react";
import {
  FiChevronRight,
  FiChevronLeft,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiHeart,
  FiX,
  FiPlusCircle,
  FiMail,
} from "react-icons/fi";
import ImageEvent from "@/assets/events/imageEvents.png";
import { Button } from "../ui/button";

import EventRotator from "./sponsoredEventsCards";
import BusinessesWithEvents from "./businessesWithActiveEvents";
import VolunteerOpportunities from "./volunteerOpportunities";
import { EllipsisIcon } from "lucide-react";

export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState("Upcoming");

  const navItems = [
    "Upcoming",
    "Near By",
    "Arts",
    "Business",
    "Charity and Causes",
    "Community",
    "Fashion",
    "Film & Media",
    "Food & Drink",
  ] as const;

  // 🔹 Extra Event Options (Sidebar & Top Filter)
  const EVENTS_OPTIONS = [
    { label: "Create Events", icon: FiPlusCircle },
    { label: "My Events", icon: FiCalendar },
    { label: "Interested Events", icon: FiHeart },
    { label: "Invited", icon: FiMail },
  ];
  // inside EventsPage component
  const [showCardBusiness, setShowCardBusiness] = useState(true);
  const [showCardMyEvents, setShowCardMyEvents] = useState(true);
  const [showCardSponsored, setShowCardSponsored] = useState(true);
  const [showVolunteer, setShowCardVolunteer] = useState(true);

  const [activeOption, setActiveOption] = useState(EVENTS_OPTIONS[0].label);

  // 🔹 Events by category
  const EVENTS_BY_CATEGORY: Record<string, any[]> = {
    Upcoming: [
      {
        title: "Upcoming Event 1",
        date: "Tomorrow",
        time: "7:30 PM",
        location: "Fiserv Forum",
        price: "Free",
        img: ImageEvent,
      },
      {
        title: "Upcoming Event 1",
        date: "Tomorrow",
        time: "7:30 PM",
        location: "Fiserv Forum",
        price: "Free",
        img: ImageEvent,
      },
      {
        title: "Upcoming Event 2",
        date: "Next Week",
        time: "6:00 PM",
        location: "City Hall",
        price: "$15.00",
        img: ImageEvent,
      },
      {
        title: "Upcoming Event 1",
        date: "Tomorrow",
        time: "7:30 PM",
        location: "Fiserv Forum",
        price: "Free",
        img: ImageEvent,
      },
      {
        title: "Upcoming Event 1",
        date: "Tomorrow",
        time: "7:30 PM",
        location: "Fiserv Forum",
        price: "Free",
        img: ImageEvent,
      },
    ],
    "Food & Drink": [
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
    ],
    "Film & Media": [
      {
        title: "Movie Premiere",
        date: "Saturday",
        time: "8:00 PM",
        location: "Cinema Hall",
        price: "$25.00",
        img: ImageEvent,
      },
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
    ],
    "Near By": [
      {
        title: "Concert Near You",
        date: "Today",
        time: "8:00 PM",
        location: "Downtown",
        price: "$20.00",
        img: ImageEvent,
      },
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
    ],
    Arts: [
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
      {
        title: "Art Exhibition",
        date: "Friday",
        time: "5:00 PM",
        location: "Art Gallery",
        price: "Free",
        img: ImageEvent,
      },
    ],
    Business: [
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
      {
        title: "Startup Meetup",
        date: "Monday",
        time: "9:00 AM",
        location: "Tech Park",
        price: "$50.00",
        img: ImageEvent,
      },
    ],
    "Charity and Causes": [
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
      {
        title: "Charity Marathon",
        date: "Sunday",
        time: "7:00 AM",
        location: "City Park",
        price: "Donation",
        img: ImageEvent,
      },
    ],
    Community: [
      {
        title: "Community Gathering",
        date: "Saturday",
        time: "6:00 PM",
        location: "Community Center",
        price: "Free",
        img: ImageEvent,
      },
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
    ],
    Fashion: [
      {
        title: "Fashion Show",
        date: "Next Month",
        time: "8:00 PM",
        location: "Expo Center",
        price: "$100.00",
        img: ImageEvent,
      },
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
      {
        title: "Food Fest",
        date: "Friday",
        time: "7:30 PM",
        location: "Main Street",
        price: "$10.00",
        img: ImageEvent,
      },
    ],
  };
  const scrollRef = useRef<HTMLDivElement>(null);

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
      <div className="rounded-lg border bg-white shadow-sm hover:shadow-md transition">
        <div className="relative">
          <img
            src={img}
            alt={title}
            className="h-40 sm:h-48 w-full object-cover rounded-t-lg"
          />
          <Button
            onClick={() => setLiked(!liked)}
            className="absolute right-3 top-3 rounded-full bg-white/80 p-1.5 shadow hover:bg-white"
          >
            <FiHeart
              size={18}
              className={liked ? "text-red-500 fill-red-500" : "text-gray-700"}
            />
          </Button>
        </div>
        <div className="p-3">
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">
            {title}
          </h3>
          <div className="mt-2 flex items-center gap-2 text-xs text-gray-600 flex-wrap">
            <span className="flex items-center gap-1">
              <FiCalendar className="text-blue-600" size={14} /> {date}
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              <FiClock className="text-blue-600" size={14} /> {time}
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              <FiMapPin className="text-blue-600" size={14} /> {location}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900">{price}</span>
            <Button className="rounded-none border border-blue-600 bg-white px-3 py-1 text-xs sm:text-sm font-medium text-blue-600 hover:bg-blue-50">
              Join
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 bg-white">
      {/* Left Main Section */}
      <div className="col-span-1 lg:col-span-3">
        {/* Categories scroll bar */}
        <div className="container py-2 mx-auto px-2 sm:px-4">
          <div className="flex justify-center items-center">
            {/* Left Scroll Button (hidden on small screens) */}
            <Button
              onClick={() => scroll("left")}
              className="hidden sm:flex h-6 w-6 items-center justify-center rounded-full mx-2 border border-blue-600 text-blue-600 bg-white hover:bg-transparent"
            >
              <FiChevronLeft size={16} />
            </Button>

            {/* Scrollable Nav */}
            <div
              ref={scrollRef}
              className="flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar max-w-full"
            >
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveCategory(item)}
                  className={`h-7 rounded-full px-3 sm:px-4 text-xs sm:text-sm font-medium whitespace-nowrap border ${
                    activeCategory === item
                      ? "bg-white text-blue-600 border-blue-600"
                      : "text-gray-700 border-gray-300 hover:text-gray-900"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Right Scroll Button (hidden on small screens) */}
            <Button
              onClick={() => scroll("right")}
              className="hidden sm:flex h-6 w-6 items-center justify-center rounded-full mx-2 border border-blue-600 text-blue-600 bg-white hover:bg-transparent"
            >
              <FiChevronRight size={16} />
            </Button>
          </div>
        </div>

        {/* Top filter options */}
        <div className="flex flex-wrap justify-start mx-2 sm:mx-8 py-2 gap-2">
          {EVENTS_OPTIONS.map((option, idx) => (
            <button
              key={idx}
              onClick={() => setActiveOption(option.label)}
              className={`h-8 rounded-md px-3 sm:px-5 text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-2
                ${
                  activeOption === option.label
                    ? "border border-blue-600 text-blue-600"
                    : "border border-transparent text-gray-700 hover:text-blue-600 hover:border-blue-600"
                }`}
            >
              <option.icon
                size={16}
                className={
                  activeOption === option.label
                    ? "text-blue-600"
                    : "text-gray-500"
                }
              />
              {option.label}
            </button>
          ))}
        </div>

        {/* Events grid */}
        <div className="mx-2 sm:mx-8 py-6 border-b border-gray-200">
          <h1 className="text-lg sm:text-2xl font-bold text-gray-900 mb-4">
            {activeCategory} Events
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {EVENTS_BY_CATEGORY[activeCategory]?.map((e, idx) => (
              <EventCard key={idx} {...e} />
            ))}
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="col-span-1 px-2 sm:px-0 space-y-4">
        {/* Event Options */}
        {showCardMyEvents&&
        <div className="bg-[#F5FAFF] rounded-xl shadow-md border border-blue-200 p-3">
          <div className="flex justify-between items-center">
          <h2 className="font-bold text-md text-gray-900">My Event Options</h2>
              <div className="gap-2 flex justify-between">
                <Button
                  size="icon"
                  aria-label="More options"
                  className="hover:bg-gray-100 max-w-[30px] bg-white h-6 hover:shadow-sm rounded-xl"
                >
                  <EllipsisIcon className="text-gray-600" />
                </Button>
                <Button
                  size="icon"
                  aria-label="Close"
                  onClick={() => setShowCardMyEvents(false)} // 🔹 hide when clicked
                  className="hover:bg-gray-100 max-w-[30px] bg-white h-6 hover:shadow-sm rounded-xl"
                >
                  <FiX className="text-gray-600" />
                </Button>
              </div></div>
          <div className="mt-3 space-y-2">
            {EVENTS_OPTIONS.map((opt, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 p-2 rounded-md hover:bg-blue-50 cursor-pointer"
              >
                <opt.icon className="text-blue-600" size={18} />
                <span className="text-gray-700 text-sm">{opt.label}</span>
              </div>
            ))}
          </div>
        </div>
}
        {/* Sponsored Events */}
        {showCardSponsored && (
          <div className="bg-[#F5FAFF] rounded-xl shadow-md border border-blue-200">
            <div className="flex justify-between items-center p-3">
              <p className="text-gray-600 text-md sm:text-lg">
                Sponsored Events
              </p>
              <div className="gap-2 flex justify-between">
                <Button
                  size="icon"
                  aria-label="More options"
                  className="hover:bg-gray-100 max-w-[30px] bg-white h-6 hover:shadow-sm rounded-xl"
                >
                  <EllipsisIcon className="text-gray-600" />
                </Button>
                <Button
                  size="icon"
                  aria-label="Close"
                  onClick={() => setShowCardSponsored(false)} // 🔹 hide when clicked
                  className="hover:bg-gray-100 max-w-[30px] bg-white h-6 hover:shadow-sm rounded-xl"
                >
                  <FiX className="text-gray-600" />
                </Button>
              </div>
            </div>
            <EventRotator
              events={[
                    {
                  id: 1,
                  artistName: "sara ali",
                  venue: "Jackson Live &",
                  date: "Sept 5 • 7:30 PM",
                  location: "Fiserv Forum",
                  price: "From $39.23",
                  imageUrl:
                    "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=500&q=80",
                  showArrow: true,
                },
                    {
                  id: 1,
                  artistName: "shaheer ahmed",
                  venue: "Jackson Live &",
                  date: "Sept 5 • 7:30 PM",
                  location: "Fiserv Forum",
                  price: "From $39.23",
                  imageUrl:
                    "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=500&q=80",
                  showArrow: true,
                },
                {
                  id: 1,
                  artistName: "Alex Miller",
                  venue: "Jackson Live &",
                  date: "Sept 5 • 7:30 PM",
                  location: "Fiserv Forum",
                  price: "From $39.23",
                  imageUrl:
                    "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=500&q=80",
                  showArrow: true,
                },
              ]}
            />
          </div>
        )}
        {/* Businesses With Events */}
        {showCardBusiness && (
          <div className="bg-[#F5FAFF] rounded-xl shadow-md border border-blue-200">
            <div className="flex items-center justify-between p-3">
              <p className="text-gray-600 text-sm sm:text-[16px]">
                Businesses With Events
              </p>
              <div className="gap-2 flex">
                <Button
                  size="icon"
                  aria-label="More options"
                  className="hover:bg-gray-100 max-w-[30px] bg-white h-6 hover:shadow-sm rounded-xl"
                >
                  <EllipsisIcon className="text-gray-600" />
                </Button>
                <Button
                  size="icon"
                  aria-label="Close"
                  onClick={() => setShowCardBusiness(false)} // 🔹 hide when clicked
                  className="hover:bg-gray-100 max-w-[30px] bg-white h-6 hover:shadow-sm rounded-xl"
                >
                  <FiX className="text-gray-600" />
                </Button>
              </div>
            </div>
            <div className="px-1 py-3 sm:py-4">
              <BusinessesWithEvents />
            </div>
          </div>
        )}
        {showVolunteer&&
        <div className="bg-[#F5FAFF] rounded-xl shadow-md border border-blue-200">
          <div className="flex items-center justify-between p-3">
            <p className="text-gray-600 text-md sm:text-lg">
              Volunteer Opportunities
            </p>
            <div className="gap-2 flex">
                <Button
                  size="icon"
                  aria-label="More options"
                  className="hover:bg-gray-100 max-w-[30px] bg-white h-6 hover:shadow-sm rounded-xl"
                >
                  <EllipsisIcon className="text-gray-600" />
                </Button>
                <Button
                  size="icon"
                  aria-label="Close"
                  onClick={() => setShowCardVolunteer(false)} // 🔹 hide when clicked
                  className="hover:bg-gray-100 max-w-[30px] bg-white h-6 hover:shadow-sm rounded-xl"
                >
                  <FiX className="text-gray-600" />
                </Button>
              </div>
          </div>
          <div className="p-3 sm:p-4">
            <VolunteerOpportunities />
          </div>
        </div>
        }
      </div>
    </div>
  );
}

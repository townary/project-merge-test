import React, { useRef, useState } from "react";
import { FiChevronRight, FiChevronLeft } from "react-icons/fi";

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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3">
      <div className="space-y-0 sticky top-5 col-span-2">
        <div className="container mx-auto mt-0 px-4">
          <div className="flex justify-center items-center">
            {/* Left Scroll Button */}
            <button
              onClick={() => scroll("left")}
              className="h-7 rounded-full px-1 mx-2 text-sm border-blue-600 font-medium bg-white hover:text-blue-500 text-blue-600 border"
            >
              <FiChevronLeft size={20} />
            </button>

            {/* Scrollable Nav */}
            <div
              ref={scrollRef}
              className="flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar max-w-[800px]"
            >
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => handleTabChange(item)}
                  className={`h-7 rounded-full px-4 text-sm font-medium leading-none whitespace-nowrap ${
                    activeTab === item
                      ? "bg-white text-blue-600 border-blue-600 border"
                      : "text-gray-700 hover:text-gray-900"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Right Scroll Button */}
            <button
              onClick={() => scroll("right")}
              className="h-7 rounded-full px-1 mx-2 text-sm border-blue-600 font-medium bg-white hover:text-blue-500 text-blue-600 border"
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

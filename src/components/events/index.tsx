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
    <div className="grid grid-cols-1 lg:grid-cols-3 bg-white">
      <div className="space-y-0 sticky top-5 col-span-2">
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
              className="flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar max-w-[800px]"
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
      </div>
    </div>
  );
}

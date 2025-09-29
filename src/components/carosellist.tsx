import React from "react";
import { Button } from "./ui/button";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function Carosellist({
  scrollRef,
  navItems,
  setActiveCategory,
  activeCategory,
  scroll,
}: any) {
  return (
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
        {navItems.map((item: any) => (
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
  );
}

import React, { useState } from "react";
import { Button } from "../ui/button";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const BusinessesWithEvents = ({
  title = "Businesses with active events...",
  businesses = [
    {
      id: 1,
      avatar: "DH",
      name: "Elevare Events",
      description: "Summit Plann..",
      isFollowing: false,
    },
    {
      id: 2,
      avatar: "ES",
      name: "Event Solutions",
      description: "Corporate Events",
      isFollowing: true,
    },
    {
      id: 3,
      avatar: "CP",
      name: "City Planners",
      description: "Urban Events",
      isFollowing: false,
    },
    {
      id: 4,
      avatar: "GE",
      name: "Global Events",
      description: "International",
      isFollowing: true,
    },
    {
      id: 5,
      avatar: "EP",
      name: "Event Pros",
      description: "Professional",
      isFollowing: false,
    },
    {
      id: 6,
      avatar: "WE",
      name: "Wedding Events",
      description: "Celebrations",
      isFollowing: true,
    },
  ],
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 2;

  const toggleFollow = (id: number) => {
    console.log(`Toggled follow for business ${id}`);
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex + itemsPerPage >= businesses.length
        ? 0
        : prevIndex + itemsPerPage
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex - itemsPerPage < 0
        ? businesses.length - itemsPerPage
        : prevIndex - itemsPerPage
    );
  };

  const visibleBusinesses = businesses.slice(
    currentIndex,
    currentIndex + itemsPerPage
  );

  return (
    <div className="">
      {/* Title */}

      {/* Carousel Container */}
      <div className="flex items-center justify-between space-x-0">
        {/* Left Chevron */}
        <button
          onClick={prevSlide}
          className="p-0  bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors duration-200 border border-blue-400"
          aria-label="Previous event"
        >
          <FiChevronLeft size={24} color="blue" />
        </button>

        {/* Businesses Grid */}
        <div className="flex-1 p-1 grid grid-cols-2 gap-4">
          {visibleBusinesses.map((business) => (
            <div
              key={business.id}
              className="flex flex-col border cursor-pointer border-blue-400 items-center justify-between p-4 hover:bg-gray-50 rounded-sm transition-colors duration-200"
            >
              {/* Avatar and Info */}
              <div className="flex items-center flex-col space-y-2">
                {/* Avatar */}
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">
                    {business.avatar}
                  </span>
                </div>

                {/* Business Info */}
                <div className="text-center">
                  <h4 className="text-gray-900 font-medium text-sm truncate">
                    {business.name}
                  </h4>
                  <p className="text-gray-500 text-xs truncate mt-1">
                    {business.description}
                  </p>
                </div>
              </div>

              {/* Follow Button */}
              <Button
                onClick={() => toggleFollow(business.id)}
                className={`mt-3 px-2 py-0 rounded-none text-xs font-medium transition-all duration-200 ${
                  business.isFollowing
                    ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {business.isFollowing ? "Following" : "Follow"}
              </Button>
            </div>
          ))}
        </div>

        {/* Right Chevron */}
        <button
          onClick={nextSlide}
          className="p-0 mx-1 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors duration-200 border border-blue-400"
          aria-label="Previous event"
        >
          <FiChevronRight size={24} color="blue" />
        </button>
      </div>

      {/* Dot Indicators */}
      <div className="flex justify-center space-x-2 mt-4">
        {Array.from({
          length: Math.ceil(businesses.length / itemsPerPage),
        }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index * itemsPerPage)}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
              index === Math.floor(currentIndex / itemsPerPage)
                ? "bg-blue-600 scale-125"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Go to page ${index + 1}`}
          />
        ))}
      </div>

      {/* Page Counter */}
      <div className="text-center mt-2 text-sm text-gray-500">
        {Math.floor(currentIndex / itemsPerPage) + 1} of{" "}
        {Math.ceil(businesses.length / itemsPerPage)}
      </div>
    </div>
  );
};

export default BusinessesWithEvents;

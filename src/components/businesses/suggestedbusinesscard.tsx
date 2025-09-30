import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Button } from "../ui/button";

export const SuggestedBusiness = ({ businesses }: any) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);

  // ✅ Dynamically update items per page on resize
  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(1); // mobile
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(1); // tablet
      } else {
        setItemsPerPage(2); // desktop
      }
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);

    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const toggleFollow = (id: number) => {
    console.log(`Toggled follow for business ${id}`);
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex: number) =>
      prevIndex + itemsPerPage >= businesses.length
        ? 0
        : prevIndex + itemsPerPage
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex: number) =>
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
    <div className="w-full">
      {/* Carousel Container */}
      <div className="flex items-center justify-between">
        {/* Left Chevron */}
        <button
          onClick={prevSlide}
            className="p-[2px] bg-white rounded-full shadow-md hover:bg-gray-50 border border-blue-600"
                 aria-label="Previous product"
               >
        
          <FiChevronLeft size={20} className="text-blue-700" />
        </button>

        {/* Businesses Grid */}
        <div
          className="flex-1 p-1 grid gap-4"
          style={{
            gridTemplateColumns: `repeat(${itemsPerPage}, minmax(0, 1fr))`,
          }}
        >
          {visibleBusinesses.map((business: any) => (
            <div
              key={business.id}
              className="flex flex-col border cursor-pointer border-blue-400 items-center justify-between p-4 hover:bg-gray-50 rounded-none transition-colors duration-200"
            >
              {/* Avatar */}
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-2">
                <span className="text-white font-bold text-sm">
                  {business.avatar}
                </span>
              </div>

              {/* Business Info */}
              <h4 className="text-gray-900 font-medium  xl:text-sm text-center break-words max-w-[120px]">
                {business.name}
              </h4>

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
          className="p-[2px] mx-1 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors duration-200 border border-blue-400"
          aria-label="Next event"
        >
          <FiChevronRight size={20} className="text-blue-700" />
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
    </div>
  );
};

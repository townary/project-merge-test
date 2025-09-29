// EventRotator.jsx
import React, { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// Sample data structure - you can replace this with your actual data
const sampleWineData = [
  {
    id: 1,
    wineName: "Banfi San Angelo Pinot Grigio",
    description: "White-gold. Fresh bouquet with notes of citrus and pear",
    price: "From $39.23",
    imageUrl:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 2,
    wineName: "Château Margaux Red Wine",
    description: "Rich ruby color with aromas of blackberry and oak",
    price: "From $89.99",
    imageUrl:
      "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 3,
    wineName: "Sauvignon Blanc Reserve",
    description: "Crisp and refreshing with tropical fruit notes",
    price: "From $29.99",
    imageUrl:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 4,
    wineName: "Cabernet Sauvignon Premium",
    description: "Full-bodied with dark fruit flavors and smooth finish",
    price: "From $45.50",
    imageUrl:
      "https://images.unsplash.com/photo-1474722883778-792e799030e3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
  },
];

const BusinessSponsoredProducts = ({ events = sampleWineData }) => {
  const [currentEventIndex, setCurrentEventIndex] = useState(0);

  const nextEvent = () => {
    setCurrentEventIndex((prevIndex) =>
      prevIndex === events.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevEvent = () => {
    setCurrentEventIndex((prevIndex) =>
      prevIndex === 0 ? events.length - 1 : prevIndex - 1
    );
  };

  const currentEvent = events[currentEventIndex];

  return (
    <div className="flex flex-col items-center mx-1">
      <div className="flex items-center gap-1 justify-center  ">
        {/* Left Arrow */}
        <button
          onClick={prevEvent}
          className="p-1 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors duration-200 border border-blue-600"
          aria-label="Previous product"
        >
          <FiChevronLeft size={20} className="text-blue-700  " />
        </button>

        <div className="">
          <WineProductCard
            wineName={currentEvent.wineName}
            description={currentEvent.description}
            price={currentEvent.price}
            imageUrl={currentEvent.imageUrl}
            className="mx-auto"
          />
        </div>

        {/* Right Arrow */}
        <button
          onClick={nextEvent}
          className="p-1 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors duration-200 border border-blue-600"
          aria-label="Next product"
        >
          <FiChevronRight size={20} className="text-blue-600" />
        </button>
      </div>

      {/* Dot Indicators */}
      <div className="flex space-x-2 my-2">
        {events.map((event: any, index: any) => (
          <button
            key={event.id}
            onClick={() => setCurrentEventIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
              index === currentEventIndex
                ? "bg-blue-600 scale-125"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Go to product ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

// Wine Product Card Component with Side by Side Layout
// Wine Product Card Component with Side by Side Layout
const WineProductCard = ({
  wineName,
  description,
  price,
  imageUrl,
  className = "",
}: any) => {
  return (
    <div
      className={`bg-white rounded-none shadow-sm overflow-hidden border border-gray-200 w-80 h-24 ${className}`}
    >
      <div className="flex h-full">
        {/* Image Section - Left Side */}
        <div className="w-2/5 bg-gray-100">
          <img
            src={imageUrl}
            alt={wineName}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text Section */}
        <div className="w-3/5 p-3 flex flex-col justify-between">
          <div>
            {/* Wine Name */}
            <h3 className="font-bold text-sm text-gray-900 truncate">
              {wineName}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-xs truncate mt-1">{description}</p>
          </div>

          {/* Price */}
          <div className="flex justify-end items-center">
            <p className="text-blue-500 text-sm font-semibold">{price}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessSponsoredProducts;

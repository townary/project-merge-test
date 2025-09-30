import React, { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// Example data (you can pass via props)
const sampleWineData = [
  {
    id: 1,
    wineName: "Banfi San Angelo Pinot Grigio",
    description: "White-gold. Fresh bouquet with notes of citrus and pear",
    price: "From $39.23",
    imageUrl:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 2,
    wineName: "Château Margaux Red Wine",
    description: "Rich ruby color with aromas of blackberry and oak",
    price: "From $89.99",
    imageUrl:
      "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 3,
    wineName: "Sauvignon Blanc Reserve",
    description: "Crisp and refreshing with tropical fruit notes",
    price: "From $29.99",
    imageUrl:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 4,
    wineName: "Cabernet Sauvignon Premium",
    description: "Full-bodied with dark fruit flavors and smooth finish",
    price: "From $45.50",
    imageUrl:
      "https://images.unsplash.com/photo-1474722883778-792e799030e3?auto=format&fit=crop&w=500&q=80",
  },
];


const WineProductCard = ({
  wineName,
  description,
  price,
  imageUrl,
  className = "",
}: any) => {
  return (
    <div
      className={`flex h-28  w-full bg-white border border-gray-200 shadow-sm rounded-none overflow-hidden ${className}`}
    >
      {/* Image Section */}
      <div className="w-2/5 min-w-[100px]">
        <img
          src={imageUrl}
          alt={wineName}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Text Section */}
      <div className="w-3/5 p-2 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-sm text-gray-900 line-clamp-1">
            {wineName}
          </h3>
          <p className="text-gray-600 text-xs line-clamp-2 mt-1">
            {description}
          </p>
        </div>

        <p className="text-blue-500 text-sm font-semibold text-right">
          {price}
        </p>
      </div>
    </div>
  );
};


const BusinessSponsoredProducts = ({ events = sampleWineData }) => {
  const [currentEventIndex, setCurrentEventIndex] = useState(0);

  const nextEvent = () => {
    setCurrentEventIndex((prev) =>
      prev === events.length - 1 ? 0 : prev + 1
    );
  };

  const prevEvent = () => {
    setCurrentEventIndex((prev) =>
      prev === 0 ? events.length - 1 : prev - 1
    );
  };

  const currentEvent = events[currentEventIndex];

  return (
    <div className="flex flex-col items-center w-full">
      <div className="flex items-center px-1 gap-1 justify-center w-full">
        {/* Left Arrow */}
        <button
          onClick={prevEvent}
          className="p-[2px] bg-white rounded-full shadow-md hover:bg-gray-50 border border-blue-600"
          aria-label="Previous product"
        >
          <FiChevronLeft size={20} className="text-blue-700" />
        </button>

        {/* Product Card */}
        <WineProductCard
          wineName={currentEvent.wineName}
          description={currentEvent.description}
          price={currentEvent.price}
          imageUrl={currentEvent.imageUrl}
          className="flex-1 max-w-[320px]"
        />

        {/* Right Arrow */}
        <button
          onClick={nextEvent}
          className="p-[2px] bg-white rounded-full shadow-md hover:bg-gray-50 border border-blue-600"
          aria-label="Next product"
        >
          <FiChevronRight size={20} className="text-blue-600" />
        </button>
      </div>

      {/* Dot Indicators */}
      <div className="flex space-x-2 p-2">
        {events.map((event, index) => (
          <button
            key={event.id}
            onClick={() => setCurrentEventIndex(index)}
            className={`w-[6px] h-[6px] rounded-full transition-all duration-200 ${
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

export default BusinessSponsoredProducts;

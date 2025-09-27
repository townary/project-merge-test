// EventRotator.jsx
import React, { useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiMapPin } from 'react-icons/fi';

const EventRotator = ({ 
  events = [
    {
      id: 1,
      artistName: "Alex Miller",
      venue: "Jackson Live &",
      date: "Sept 5 • 7:30 PM",
      location: "Fiserv Forum",
      price: "From $39.23",
      imageUrl: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      showArrow: true
    },
    {
      id: 2,
      artistName: "Taylor Swift",
      venue: "The Eras Tour",
      date: "Oct 12 • 8:00 PM",
      location: "Madison Square",
      price: "From $125.50",
      imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      showArrow: true
    },
    {
      id: 3,
      artistName: "Coldplay",
      venue: "Music of the Spheres World Tour",
      date: "Nov 20 • 7:00 PM",
      location: "Wembley Stadium",
      price: "From $75.00",
      imageUrl: "https://images.unsplash.com/photo-1571974599782-87624638275f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      showArrow: true
    }
  ]
}) => {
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
    <div className="flex flex-col items-center mx-1  ">
      {/* Main Container with Arrows on Sides */}
      <div className="flex items-center justify-center space-x-2 w-full">
        {/* Left Arrow - Outside */}
        <button
          onClick={prevEvent}
          className="p-0 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors duration-200 border border-blue-400"
          aria-label="Previous event"
        >
                      <FiChevronLeft size={24} color='blue'  />

        </button>
         

        {/* Event Card Container */}
        <div className="flex-1 max-w-md">
          <EventCardWithImage
            artistName={currentEvent.artistName}
            venue={currentEvent.venue}
            date={currentEvent.date}
            location={currentEvent.location}
            price={currentEvent.price}
            imageUrl={currentEvent.imageUrl}
            showArrow={currentEvent.showArrow}
            className="mx-auto"
          />
        </div>

        {/* Right Arrow - Outside */}
      <button
          onClick={prevEvent}
          className="p-0 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors duration-200 border border-blue-400"
          aria-label="Previous event"
        >
                      <FiChevronRight size={24} color='blue'  />

        </button>
      </div>

      {/* Dot Indicators */}
      <div className="flex space-x-2 mt-6">
        {events.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentEventIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
              index === currentEventIndex ? 'bg-blue-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Go to event ${index + 1}`}
          />
        ))}
      </div>

      
    </div>
  );
};

// Event Card Component with Image
const EventCardWithImage = ({ 
  artistName = "Alex Miller",
  venue = "Jackson Live &",
  date = "Sept 5 • 7:30 PM",
  location = "Fiserv Forum",
  price = "From $39.23",
  imageUrl = "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
  showArrow = true,
  className = ""
}) => {
  return (
    <div className={`bg-white  shadow-md overflow-hidden border border-blue-400 max-w-sm ${className}`}>
      {/* Image Section */}
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={`${artistName} at ${venue}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
      </div>
      
      {/* Content Section */}
      <div className="p-4">
        {/* Artist and Venue */}
        <div className="mb-3">
          <h3 className="font-bold text-lg text-gray-900 leading-tight">{artistName}</h3>
          <p className="text-gray-600 text-sm mt-1 leading-relaxed">{venue}</p>
        </div>
        
        {/* Date and Location */}
        <div className="flex items-center text-gray-500 text-xs space-x-2 mb-3">
          <span>{date}</span>
 <span className="flex items-center gap-1">
              <FiMapPin className="text-blue-600" size={14} /> {location}
            </span>       
        </div>
        
        {/* Price and Arrow */}
        <div className="flex justify-end items-center pt-2 border-t border-gray-100 text-blue-400">
          <p className="text-blue-500 font-medium text-lg">{price}</p>
       
        </div>
      </div>
    </div>
  );
};

export default EventRotator;
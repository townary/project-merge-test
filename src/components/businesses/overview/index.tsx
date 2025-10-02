import React, { useState } from "react";

const OverviewCard = () => {
  const [expanded, setExpanded] = useState(false);

  const text =
    "It all began in 2011, our guests have been enjoying our made from scratch Mediterranean inspired dishes while relaxing in our rustic and elegant wine country atmosphere. Our chefs take pride in crafting every dish with fresh ingredients, and we continue to provide a welcoming environment for all our guests.";

  return (
    <div className="relative bg-white rounded-lg p-4 border">
      {/* Content */}
      <h3 className="text-blue-500 font-semibold mb-2">Overview</h3>

      <p className="text-gray-600 text-sm leading-relaxed">
        {expanded ? text : text.substring(0, 120) + "..."}
      </p>

      <button
        className="mt-2 text-blue-500 text-sm font-medium hover:underline"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "Read Less" : "Read More"}
      </button>
    </div>
  );
};

export default OverviewCard;

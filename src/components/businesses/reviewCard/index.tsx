import React from "react";
import { FaStar } from "react-icons/fa";

type ReviewCardProps = {
  avgRating: number;
  totalReviews: number;
  user: {
    name: string;
    avatar: string;
    time: string;
    translation?: string;
    rating: number;
    review: string;
  };
};

const ReviewCard: React.FC<ReviewCardProps> = ({ avgRating, totalReviews, user }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-blue-500 font-semibold">Reviews</h3>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <span>{avgRating.toFixed(1)}</span>
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={i < Math.round(avgRating) ? "fill-[#FFAA01]" : "fill-gray-300"}
              />
            ))}
          </div>
          <span className="ml-1">{totalReviews} reviews</span>
        </div>
      </div>

      {/* User Info */}
      <div className="flex items-center mb-3 gap-2">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-100 shadow-sm"
        />
        <div>
          <h4 className="font-semibold text-m">{user.name}</h4>
          <p className="text-xs text-gray-500">
            {user.time} · {user.translation || "Translation"}
          </p>
        </div>
        <div className="ml-auto flex items-center space-x-1 text-[#FFAA01] text-sm">
          <span className="text-gray-700 font-medium">{user.rating.toFixed(1)}</span>
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={i < user.rating ? "fill-[#FFAA01]" : "fill-gray-300"}
            />
          ))}
        </div>
      </div>

      {/* Review Text */}
      <p className="text-gray-600 mt-1 text-sm leading-relaxed">{user.review}</p>

      {/* Footer link */}
      <button className="text-blue-500 text-sm font-medium hover:underline mt-2">
        All reviews
      </button>
    </div>
  );
};

export default ReviewCard;

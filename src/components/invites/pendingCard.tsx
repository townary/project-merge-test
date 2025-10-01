import React, { useState } from "react";
import { FaRegHandPaper } from "react-icons/fa";
import { LiaCheckSolid } from "react-icons/lia";

type CardProps = {
  user: any;
  index: any;
};

const PendingCard: React.FC<CardProps> = ({ user }) => {
  const [nudged, setNudged] = useState(false);

  return (
    <div className="p-4 bg-white rounded-lg shadow-md flex flex-col items-center relative">
      {/* Close Button */}
      <div className="absolute top-2 right-2 cursor-pointer text-gray-400 hover:text-gray-600">
        ×
      </div>

      {/* Avatar */}
      <div className="w-12 h-12 rounded-full bg-blue-700 flex items-center justify-center text-white text-lg font-semibold">
        {user.initials}
      </div>

      {/* Name */}
      <div className="mt-2 text-sm font-medium text-black">{user.name}</div>

      {/* Action Buttons */}
      <div className="mt-4 flex space-x-2">
        {/* Nudge / Nudged Button */}
        <button
          onClick={() => setNudged(!nudged)}
          className={`flex items-center justify-center px-3 py-1 text-sm font-medium rounded border transition-colors ${
            nudged
              ? "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-300"
              : "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-300"
          }`}
        >
          {nudged ? (
            <div className="flex items-center">
              <LiaCheckSolid className="mr-1" size={14} />
              <span>Nudged</span>
            </div>
          ) : (
            <div className="flex items-center">
              <FaRegHandPaper className="mr-1" size={14} />
              <span>Nudge</span>
            </div>
          )}
        </button>

        {/* Withdraw Button */}
        <button className="flex items-center justify-center px-3 py-1 text-sm font-medium text-blue-400 bg-gray-100 rounded border border-gray-200 hover:bg-gray-200 transition-colors">
          Withdraw
        </button>
      </div>
    </div>
  );
};

export default PendingCard;

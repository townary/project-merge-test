import React, { useState } from "react";
import { FaRegHandPaper } from "react-icons/fa";
import { LiaCheckSolid } from "react-icons/lia";
import { Button } from "../ui/button";

type CardProps = {
  user: any;
  index: any;
};

export const PendingCard: React.FC<CardProps> = ({ user }) => {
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
        <Button
          onClick={() => setNudged(!nudged)}
          className={`flex items-center justify-center bg-white hover:bg-[#F5FAFE] hover:shadow px-3 py-1 text-sm font-medium rounded  ${
            nudged
              ? "  text-blue-700  hover:bg-opacity-100 "
              : " text-blue-700  hover:bg-opacity-100 "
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
        </Button>

        {/* Withdraw Button */}
        <Button className="flex text-blue-600 items-center justify-center px-3 py-1 text-sm font-medium  bg-[#ffffff] rounded  hover:bg-[#F5FAFE] hover:shadow transition-colors">
          Withdraw
        </Button>
      </div>
    </div>
  );
};

export default PendingCard;

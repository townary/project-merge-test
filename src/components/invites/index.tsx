import React, { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { Button } from "../ui/button";
import { Search } from "lucide-react";
import InviteCard from "./InvideCard";
import PendingCard from "./pendingCard";

const InviteFriends: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"pending" | "history"|"none">("none");

  const pendingInvitations = Array(16).fill({
    id: 1,
    name: "Dennis Han",
    initials: "DH",
  });

  const historyInvitations = Array(16).fill({
    id: 2,
    name: "Dennis Han",
    initials: "DH",
  });

  const invitations =
    activeTab === "pending" ? pendingInvitations : historyInvitations;

  return (
    <div className="p-6 bg-white min-h-screen">
      <h1 className="text-2xl font-bold mb-4">
        Invite Friends Who'll Love Your Business!
      </h1>
         <div className="flex justify-end items-center space-x-2">
          <Button className="bg-blue-700 hover:bg-blue-600 text-white py-2 px-4 rounded text-sm">
            <FiPlus className="text-white" strokeWidth={3} size={20} /> Invite
            All
          </Button>
        </div>

      <div className="flex items-center border-b border-gray-300 mb-4 gap-2">
        <button
          onClick={() => setActiveTab("pending")}
          className={`py-2 px-4 font-medium ${
            activeTab === "pending"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-blue-600"
          }`}
        >
          Pending
        </button>
        <button
          onClick={() => setActiveTab("history")}
          className={`py-2 px-4 font-medium ${
            activeTab === "history"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-blue-600"
          }`}
        >
          History
        </button>

        {/* Search Input with Icon */}
        <div className="relative ml-4">
          <input
            type="text"
            placeholder="Search Member"
            className="border border-gray-300 rounded pl-9 pr-3 py-1.5 text-sm border-none outline-none focus:ring-blue-500"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Search size={16} />
          </span>
        </div>
      </div>


     

  {activeTab === "pending" ? (
  // Pending → PendingCard grid
  <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-2">
    {invitations.map((user, index) => (
      <PendingCard key={index} user={user} index={index} />
    ))}
  </div>
) : activeTab === "history" ? (
  // History → Empty
  <div className="text-center text-gray-500 py-10 w-full">
    No history available.
  </div>
) : (
  // Other → InviteCard grid
  <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-3">
    {invitations.map((user, index) => (
      <InviteCard key={index} user={user} index={index} />
    ))}
  </div>
)}

    </div>
  );
};

export default InviteFriends;

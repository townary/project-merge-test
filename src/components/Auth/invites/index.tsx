import React, { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { Button } from "../../ui/button";
import { Search } from "lucide-react";
import InviteCard from "./InvideCard";
import { PendingCard } from "./pendingCard";

const InviteFriends: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"none" | "pending" | "history">(
    "none"
  );
  const [invitedUsers, setInvitedUsers] = useState<number[]>([]);
  const [allInvited, setAllInvited] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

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

  // Handle single invite
  const handleInvite = (id: number) => {
    if (!invitedUsers.includes(id)) {
      setInvitedUsers((prev) => [...prev, id]);
      setSuccessMessage("✅ Success! Friend invited.");
    }
  };

  // Handle invite all
  const handleInviteAll = () => {
    const allIds = invitations.map((_, idx) => idx);
    setInvitedUsers(allIds);
    setAllInvited(true);
    setSuccessMessage("✅ Success! All friends invited.");
  };

  return (
    <div className="p-6 bg-white min-h-screen">
      <h1 className="text-2xl font-bold mb-4">
        Invite Friends Who'll Love Your Business!
      </h1>

      {/* Show invite-all button & messages when no tab is selected */}
      {activeTab === "none" && (
        <>
          <div className="flex justify-end items-center space-x-2">
            {allInvited ? (
              <Button
                disabled
                className="bg-blue-700 text-white py-2 px-4 rounded text-sm cursor-not-allowed"
              >
                Invited
              </Button>
            ) : (
              <Button
                onClick={handleInviteAll}
                className="bg-blue-700 hover:bg-blue-600 text-white py-2 px-4 rounded text-sm"
              >
                <FiPlus className="text-white" strokeWidth={3} size={20} /> Invite All
              </Button>
            )}
          </div>

          {/* Messages */}
          <div className="flex flex-col items-end">
            {!successMessage ? (
              <p className="text-[#CB3A31] text-sm mt-1">
                Maximum of 50 invites per session limit to prevent spam
              </p>
            ) : (
              <p className="text-[#34A853] text-sm mt-1">{successMessage}</p>
            )}
          </div>
        </>
      )}

      {/* Tabs */}
      <div className="flex items-center border-b border-gray-300 mb-4 gap-2">
        <Button
          onClick={() => setActiveTab("pending")}
          className={`py-2 px-4 font-medium bg-white rounded-none hover:bg-transparent ${
            activeTab === "pending"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-blue-600"
          }`}
        >
          Pending
        </Button>
        <Button
          onClick={() => setActiveTab("history")}
          className={`py-2 px-4 font-medium bg-white rounded-none hover:bg-transparent ${
            activeTab === "history"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-blue-600"
          }`}
        >
          History
        </Button>

        {/* Search Input */}
        <div className="relative ml-4">
          <input
            type="text"
            placeholder="Search Member"
            className="  pl-9 pr-3 py-1.5 text-sm outline-none"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Search size={16} />
          </span>
        </div>
      </div>

      {activeTab === "pending" ? (
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
          {invitations.map((user, index) => (
            <PendingCard
              key={index}
              user={user}
              index={index}
         
            />
          ))}
        </div>
      ) : activeTab === "history" ? (
        <div className="text-center text-gray-500 py-10 w-full">
          No history available.
        </div>
      ) : (
        // Default Tab → Invite Cards
        <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {invitations.map((user, index) => (
            <InviteCard
              key={index}
              user={user}
              index={index}
              invited={invitedUsers.includes(index)}
              onInvite={() => handleInvite(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default InviteFriends;

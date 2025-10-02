import { FiPlus } from "react-icons/fi";
import { Button } from "../../ui/button";

export default function InviteCard({ index, user, invited, onInvite }: any) {
  return (
    <div
      key={index}
      className="relative p-3 border border-gray-200 rounded-lg shadow-md bg-white flex flex-col items-center"
    >
      {/* Close Icon */}
      <button className="absolute top-2 right-2 text-gray-400 hover:text-red-500 text-lg font-bold">
        ×
      </button>

      {/* Avatar */}
      <div className="w-12 h-12 bg-blue-700 rounded-full flex items-center justify-center text-white font-semibold text-lg mb-2">
        {user.initials}
      </div>

      {/* Name */}
      <p className="text-sm font-medium text-center mb-2">{user.name}</p>

      {/* Actions */}
      <div className="flex justify-center">
        {invited ? (
          <Button
            disabled
            className="px-3 py-2 text-xs bg-gray-200 text-gray-500 rounded cursor-not-allowed"
          >
            Invited
          </Button>
        ) : (
          <Button
            onClick={onInvite}
            className="px-3 py-2 text-xs bg-[#F5FAFF] text-blue-500 rounded hover:bg-opacity-70"
          >
            <FiPlus className="text-blue-500" strokeWidth={3} size={18} />
            Invite
          </Button>
        )}
      </div>
    </div>
  );
}

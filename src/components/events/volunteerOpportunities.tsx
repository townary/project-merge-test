import { Button } from "../ui/button";
import { FiBookmark, FiMapPin } from "react-icons/fi";

const VolunteerOpportunities = ({
  title = "Volunteer Opportunities",
  opportunities = [
    {
      id: 1,
      role: "Guest Check-In",
      eventType: "Conferences Event",
      venue: "Fiserv Forum",
      date: "Sept 5th @ 7:30 PM",
      status: "apply",
    },
    {
      id: 2,
      role: "Room Attendant",
      eventType: "Conferences Event",
      venue: "Fiserv Forum",
      date: "Sept 5th @ 7:30 PM",
      status: "apply",
    },
  ],
}) => {
  const handleApply = (id: number) => {
    console.log(`Applied for volunteer opportunity ${id}`);
  };

  return (
    <div className="p-2">
      {/* Title - Matching the design style */}

      {/* Opportunities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
        {opportunities.map((opportunity) => (
          <div
            key={opportunity.id}
            className="border-b cursor-pointer bg-white rounded-none p-2 hover:shadow-md transition-shadow duration-200"
          >
            {/* Role - Bold heading as in design */}
            <div className=" flex justify-between">
              <h3 className="text-gray-900 font-bold text-base ">
                {opportunity.role}
              </h3>
              <p className="text-gray-500 text-sm">{opportunity.date}</p>
            </div>
            <div>
              {" "}
              <p className="text-gray-500 text-sm">Conference event</p>
            </div>

            <div className="mb-3">
              <div className="flex items-center justify-between">
                <div className="text-gray-700 text-sm flex items-center gap-2">
                  <FiMapPin className="text-gray-700" size={14} />{" "}
                  {opportunity.venue}
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleApply(opportunity.id)}
                    className="bg-white border border-blue-600 text-gray-500 px-2 py-1 rounded text-sm font-medium hover:bg-white-100 transition-colors duration-200"
                  >
                    <FiBookmark color="blue" size={24} />
                  </Button>
                  <Button
                    onClick={() => handleApply(opportunity.id)}
                    className="bg-blue-600 text-white px-2 py-1 rounded text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
                  >
                    Apply
                  </Button>
                </div>
              </div>
            </div>

            {/* Date and Apply Button - Exactly as in design */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default VolunteerOpportunities;

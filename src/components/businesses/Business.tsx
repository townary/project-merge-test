import React, { useRef, useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Star,
  Clock,
  Heart,
  EllipsisIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Carosellist from "../carosellist";
import { FiCalendar, FiHeart, FiX } from "react-icons/fi";
import { SuggestedBusiness } from "./suggestedbusinesscard";
import VolunteerOpportunities from "../events/volunteerOpportunities";
import EventRotator from "../events/sponsoredEventsCards";
import BusinessSponsoredProducts from "./sponsoredProductsCards";
import VerticalList from "../verticalList";

interface Business {
  id: string;
  name: string;
  category: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  rating: number;
  reviewCount: number;
  hours: string;
  image: string;
  isOpen: boolean;
}

interface BusinessProps {
  onBusinessClick?: (businessId: string) => void;
}

const mockBusinesses: Business[] = [
  {
    id: "1",
    name: "Jasper Coffee Co.",
    category: "Restaurant & Nightlife",
    description:
      "Artisanal coffee shop serving locally roasted beans and fresh pastries.",
    address: "123 Main St, Jasper, IN 47546",
    phone: "(000) 000-0123",
    email: "hello@jaspercoffee.com",
    website: "https://jaspercoffee.com",
    rating: 4.8,
    reviewCount: 127,
    hours: "6:00 AM - 8:00 PM",
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop",
    isOpen: true,
  },
  {
    id: "2",
    name: "Dubois County Hardware",
    category: "Shopping & Retail",
    description:
      "Family-owned hardware store with everything you need for home improvement.",
    address: "456 Oak Ave, Jasper, IN 47546",
    phone: "(000) 000-0456",
    email: "info@duboishardware.com",
    rating: 4.6,
    reviewCount: 89,
    hours: "7:00 AM - 7:00 PM",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop",
    isOpen: true,
  },
  {
    id: "3",
    name: "St. Charles Medical Center",
    category: "Health & Wellness",
    description:
      "Comprehensive medical services and emergency care for the community.",
    address: "789 Hospital Dr, Jasper, IN 47546",
    phone: "(000) 000-0789",
    email: "contact@stcharlesmedical.com",
    rating: 4.7,
    reviewCount: 234,
    hours: "24/7",
    image:
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=300&fit=crop",
    isOpen: true,
  },
  {
    id: "4",
    name: "Jasper Public Library",
    category: "Non-Profit Organizations",
    description:
      "Community library offering books, digital resources, and educational programs.",
    address: "321 Library Ln, Jasper, IN 47546",
    phone: "(000) 000-0321",
    email: "info@jasperlibrary.org",
    rating: 4.9,
    reviewCount: 156,
    hours: "9:00 AM - 9:00 PM",
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=400&h=300&fit=crop",
    isOpen: false,
  },
  {
    id: "5",
    name: "County Auto Repair",
    category: "Local Businesses",
    description:
      "Professional auto repair and maintenance services with certified mechanics.",
    address: "654 Mechanic St, Jasper, IN 47546",
    phone: "(000) 000-0654",
    email: "service@countyauto.com",
    rating: 4.5,
    reviewCount: 78,
    hours: "8:00 AM - 6:00 PM",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop",
    isOpen: true,
  },
  {
    id: "6",
    name: "Little Stars Daycare",
    category: "Child Care",
    description: "Safe and caring daycare services for children ages 1-5.",
    address: "101 Kinder Ln, Jasper, IN 47546",
    phone: "(000) 000-0101",
    email: "info@littlestars.com",
    rating: 4.9,
    reviewCount: 64,
    hours: "7:00 AM - 6:00 PM",
    image:
      "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400&h=300&fit=crop",
    isOpen: true,
  },
];

const EVENTS_OPTIONS = [
  { label: "Recently Viewed", icon: FiHeart },
  { label: "My Favourites", icon: FiCalendar },
  { label: "Top Rated", icon: FiHeart },
];
const businesses = [
  {
    id: 1,
    avatar: "DH",
    name: "Elevare Events",
    description: "Summit Plann..",
    isFollowing: false,
  },
  {
    id: 2,
    avatar: "ES",
    name: "Event Solutions",
    description: "Corporate Events",
    isFollowing: true,
  },
  {
    id: 3,
    avatar: "CP",
    name: "City Planners",
    description: "Urban Events",
    isFollowing: false,
  },
  {
    id: 4,
    avatar: "GE",
    name: "Global Events",
    description: "International",
    isFollowing: true,
  },
  {
    id: 5,
    avatar: "EP",
    name: "Event Pros",
    description: "Professional",
    isFollowing: false,
  },
  {
    id: 6,
    avatar: "WE",
    name: "Wedding Events",
    description: "Celebrations",
    isFollowing: true,
  },
];

const navItems = [
  "Local Businesses",
  "Nearby",
  "Restaurant & Nightlife",
  "Child Care",
  "Non-Profit Organizations",
  "Shopping & Retail",
  "Health & Wellness",
] as const;

export function Business({ onBusinessClick }: BusinessProps) {
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(
    null
  );
  const [showCardBusiness, setShowCardBusiness] = useState(true);
  const [showCardMyEvents, setShowCardMyEvents] = useState(true);
  const [showCardSponsored, setShowCardSponsored] = useState(true);
  const [showVolunteer, setShowCardVolunteer] = useState(true);
  const [activeCategory, setActiveCategory] = useState("Local Businesses");
  const [activeOption, setActiveOption] = useState(EVENTS_OPTIONS[0].label);
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredBusinesses = mockBusinesses.filter((business) => {
    const matchesCategory =
      activeCategory === "Nearby" || business.category === activeCategory;

    let matchesOption = true;
    if (activeOption === "Top Rated") {
      matchesOption = business.rating >= 4.7;
    } else if (activeOption === "My Favourites") {
      matchesOption = business.id === "1" || business.id === "3";
    }

    return matchesCategory && matchesOption;
  });

  const handleBusinessClick = (business: Business) => {
    onBusinessClick
      ? onBusinessClick(business.id)
      : setSelectedBusiness(business);
  };

  const handleBackClick = () => setSelectedBusiness(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -150 : 150,
        behavior: "smooth",
      });
    }
  };

  if (selectedBusiness) {
    return (
      <div className="space-y-0">
        <Button
          variant="ghost"
          onClick={handleBackClick}
          className="mb-4 text-gray-600 hover:text-gray-800"
        >
          ← Back to Businesses
        </Button>

        <Card className="overflow-hidden">
          <div className="relative h-64">
            <img
              src={selectedBusiness.image}
              alt={selectedBusiness.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4">
              <Badge
                variant={selectedBusiness.isOpen ? "default" : "secondary"}
              >
                {selectedBusiness.isOpen ? "Open" : "Closed"}
              </Badge>
            </div>
          </div>

          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  {selectedBusiness.name}
                </CardTitle>
                <p className="text-gray-600 mt-1">
                  {selectedBusiness.category}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{selectedBusiness.rating}</span>
                <span className="text-gray-500">
                  ({selectedBusiness.reviewCount})
                </span>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <p className="text-gray-700 leading-relaxed">
              {selectedBusiness.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-medium text-gray-900">Address</p>
                  <p className="text-gray-600">{selectedBusiness.address}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-medium text-gray-900">Phone</p>
                  <p className="text-gray-600">{selectedBusiness.phone}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-medium text-gray-900">Email</p>
                  <p className="text-gray-600">{selectedBusiness.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-medium text-gray-900">Hours</p>
                  <p className="text-gray-600">{selectedBusiness.hours}</p>
                </div>
              </div>
            </div>

            {selectedBusiness.website && (
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-medium text-gray-900">Website</p>
                  <a
                    href={selectedBusiness.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    Visit Website
                  </a>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-6 bg-white ">
        <div className="col-span-4">
          <div className="container mx-auto py-3 ">
            <Carosellist
              scrollRef={scrollRef}
              navItems={navItems}
              scroll={scroll}
              setActiveCategory={setActiveCategory}
              activeCategory={activeCategory}
            />
          </div>

          <div className="flex flex-wrap px-4 pt-0 pb-4 mb-4 gap-2 border-b">
            {EVENTS_OPTIONS.map((option, idx) => (
              <button
                key={idx}
                onClick={() => setActiveOption(option.label)}
                className={`h-8 rounded-md px-3 sm:px-5 text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-2
                ${
                  activeOption === option.label
                    ? "border border-blue-600 text-blue-600"
                    : "border border-transparent text-gray-700 hover:text-blue-600 hover:border-blue-600"
                }`}
              >
                <option.icon
                  size={16}
                  className={
                    activeOption === option.label
                      ? "text-blue-600"
                      : "text-gray-500"
                  }
                />
                {option.label}
              </button>
            ))}
          </div>
          <div className="my-4 px-4">
            <h1 className="text-lg sm:text-2xl font-bold text-gray-900 mb-4">
              {activeCategory}
            </h1>
          </div>

          <div className="grid  px-4  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pr-8 my-2">
            {filteredBusinesses.map((business) => (
              <Card
                key={business.id}
                className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-[1.01] border rounded-lg overflow-hidden"
                onClick={() => handleBusinessClick(business)}
              >
                <div className="relative">
                  <img
                    src={business.image}
                    alt={business.name}
                    className="w-full h-60 object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-sm">
                    <Heart className="w-4 h-4 text-gray-600" />
                  </div>
                </div>

                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">
                      {business.name}
                    </h3>
                    <div className="flex items-center gap-1 text-xs">
                      <Star className="w-4 h-4 fill-[#FFBA31] text-[#FFBA31]" />
                      <span className="font-semibold">{business.rating}</span>
                      <span className="text-gray-500">
                        ({business.reviewCount})
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 mt-1 text-xs text-gray-600">
                    <MapPin className="w-3 h-3 flex-shrink-0 text-blue-600" />
                    <span className="truncate">{business.address}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <div className="col-span-2 px-2 sm:px-0 space-y-4">
          <p className="text-gray-900 text-md sm:text-lg mt-3">Featured</p>
          {/* Sponsored Events */}
          {showCardSponsored && (
            <div className="bg-[#F5FAFF] rounded-xl shadow-md border border-blue-200">
              <div className="flex justify-between items-center p-3">
                <p className="text-gray-600 text-md sm:text-lg">
                  Sponsored Products
                </p>
                <div className="gap-2 flex justify-between">
                  <Button
                    size="icon"
                    aria-label="More options"
                    className="hover:bg-gray-100 max-w-[20px] bg-white h-6 hover:shadow-sm rounded-xl"
                  >
                    <EllipsisIcon className="text-blue-600" />
                  </Button>
                  <Button
                    size="icon"
                    aria-label="Close"
                    onClick={() => setShowCardSponsored(false)} // 🔹 hide when clicked
                    className="hover:bg-gray-100 max-w-[30px] bg-white h-6 hover:shadow-sm rounded-xl"
                  >
                    <FiX className="text-blue-700" />
                  </Button>
                </div>
              </div>
              <BusinessSponsoredProducts
                events={[
                  {
                    id: 1,
                    wineName: "Banfi San Angelo Pinot Grigio",
                    description:
                      "White-gold. Fresh bouquet with notes of citrus and pear",
                    price: "From $39.23",
                    imageUrl:
                      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                  },
                  {
                    id: 2,
                    wineName: "Château Margaux Red Wine",
                    description:
                      "Rich ruby color with aromas of blackberry and oak",
                    price: "From $89.99",
                    imageUrl:
                      "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                  },
                  {
                    id: 3,
                    wineName: "Sauvignon Blanc Reserve",
                    description:
                      "Crisp and refreshing with tropical fruit notes",
                    price: "From $29.99",
                    imageUrl:
                      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                  },
                  {
                    id: 4,
                    wineName: "Cabernet Sauvignon Premium",
                    description:
                      "Full-bodied with dark fruit flavors and smooth finish",
                    price: "From $45.50",
                    imageUrl:
                      "https://images.unsplash.com/photo-1474722883778-792e799030e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                  },
                ]}
              />
            </div>
          )}
          {showCardBusiness && (
            <div className="bg-[#F5FAFF] rounded-xl shadow-md border border-blue-200">
              <div className="flex items-center justify-between p-3">
                <p className="text-gray-600 text-md sm:text-lg">
                  Suggested Business
                </p>
                <div className="gap-2 flex">
                  <Button
                    size="icon"
                    aria-label="More options"
                    className="hover:bg-gray-100 max-w-[30px] bg-white h-6 hover:shadow-sm rounded-xl"
                  >
                    <EllipsisIcon className="text-gray-600" />
                  </Button>
                  <Button
                    size="icon"
                    aria-label="Close"
                    onClick={() => setShowCardBusiness(false)}
                    className="hover:bg-gray-100 max-w-[30px] bg-white h-6 hover:shadow-sm rounded-xl"
                  >
                    <FiX className="text-gray-600" />
                  </Button>
                </div>
              </div>
              <div className="px-1 py-3 sm:py-4">
                <SuggestedBusiness businesses={businesses} />
              </div>
            </div>
          )}
          {showVolunteer && (
            <div className="bg-[#F5FAFF] rounded-xl shadow-md border border-blue-200">
              <div className="flex items-center justify-between p-3">
                <p className="text-gray-600 text-md sm:text-lg">Job Listings</p>
                <div className="gap-2 flex">
                  <Button
                    size="icon"
                    aria-label="More options"
                    className="hover:bg-gray-100 max-w-[30px] bg-white h-6 hover:shadow-sm rounded-xl"
                  >
                    <EllipsisIcon className="text-gray-600" />
                  </Button>
                  <Button
                    size="icon"
                    aria-label="Close"
                    onClick={() => setShowCardVolunteer(false)} // 🔹 hide when clicked
                    className="hover:bg-gray-100 max-w-[30px] bg-white h-6 hover:shadow-sm rounded-xl"
                  >
                    <FiX className="text-gray-600" />
                  </Button>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <VerticalList
                  title="Job Listing"
                  opportunities={[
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
                  ]}
                />
              </div>
            </div>
          )}
        </div>{" "}
      </div>

      {filteredBusinesses.length === 0 && (
        <div className="text-center py-16">
          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            No businesses found
          </h3>
          <p className="text-gray-600 text-lg">
            Try selecting a different category or option
          </p>
        </div>
      )}
    </div>
  );
}

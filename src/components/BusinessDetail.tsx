import React, { useState } from "react";
import BusinessJobsTab from "@/components/jobs/BusinessJobsTab";
import type { Job } from "@/components/jobs/types";
import { JOB_TYPES } from "@/components/jobs/types";

import {
  Heart,
  MessageCircle,
  Phone,
  Share2,
  MapPin,
  Clock,
  Mail,
  ChefHat,
  List,
  Star,
  Bookmark,
  MoreVertical,
  Plus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BusinessPost } from './BusinessPost';
import { FiMapPin, FiCalendar, FiClock, FiLock } from "react-icons/fi";
import eventDp from "../assets/EventDp.png";


interface BusinessDetailProps {
  businessId?: string;
  onBack?: () => void;
}

interface Review {
  id: string;
  author: {
    name: string;
    avatar: string;
    timeAgo: string;
    translation?: string;
  };
  rating: number;
  content: string;
  image?: string;
}

const mockBusiness = {
  id: "1",
  name: "The Wine Bistro",
  category: "Restaurant",
  cuisine: "Contemporary American",
  status: "Open",
  rating: 4.6,
  reviewCount: 698,
  bannerImage:
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGluaW5nfGVufDB8MHwwfHx8Mg%3D%3D",
  logo: "https://images.unsplash.com/photo-1510812431401-41d2bd2722d3?w=100&h=100&fit=crop",
  about:
    "It all began in 2011, our guests have been enjoying our made from scratch Mediterranean inspired dishes while relaxing in our rustic and elegant wine country atmosphere. We take pride in sourcing the finest ingredients and creating memorable dining experiences for our valued customers.",
  address: "102 E tempor ea, Bloomington, IN 47408",
  hours: "Sun-Sat 11:00 am-4:00 pm",
  email: "thewinebistro@business.com",
  cuisines: "Contemporary American, Wine Bar, Italian",
  menu: {
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=300&h=200&fit=crop",
    items: [
      { name: "KOFFIE", price: "€2.30" },
      { name: "Koffie", price: "€2.30" },
      { name: "Grote koffie", price: "€3.10" },
      { name: "Cappuccino", price: "€2.30" },
      { name: "Chal latte", price: "€2.60" },
    ],
  },
  socials: {
    facebook: "#",
    instagram: "#",
    twitter: "#",
  },
};

const mockReview: Review = {
  id: "1",
  author: {
    name: "Tamryn Wright",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop",
    timeAgo: "20w",
    translation: "Translation",
  },
  rating: 5.0,
  content:
    "My wife and I hadn't been to The Wine Bistro in several years. The food, cocktails and service were excellent on a busy restaurant week Wednesday. We will be back soon!",
  image:
    "https://images.unsplash.com/photo-1560530756-20066ba32fcd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGNvdXBsZSUyMGVhdGluZyUyMGluJTIwYSUyMHJlc3RhdXJhbnR8ZW58MHwwfDB8fHwy",
};

const mockPosts = [
  {
    author: {
      name: "Tamryn Wright",
      handle: "@tamrynwright",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop",
      timeAgo: "20w",
      translation: "Translation",
    },
    content:
      "Sunshine, amazing company, and a feast to remember! From perfectly roasted salmon with a citrus kick to crispy pork crackling and the freshest tomato & mozzarella salad, The Copper Fork did not disappoint.",
    image:
      "https://images.unsplash.com/photo-1560530756-20066ba32fcd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGNvdXBsZSUyMGVhdGluZyUyMGluJTIwYSUyMHJlc3RhdXJhbnR8ZW58MHwwfDB8fHwy",
    experience: "Dining experience",
  },
  {
    author: {
      name: "Sarah Johnson",
      handle: "@sarahjohnson",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop",
      timeAgo: "3d",
      translation: "Translation",
    },
    content:
      "The wine selection here is absolutely incredible! Paired with their signature pasta dishes, it was a perfect evening. The staff was so knowledgeable about their wine list.",
    image:
      "https://images.unsplash.com/photo-1567608285969-48e4bbe0d399?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UGFzdGF8ZW58MHwwfDB8fHwy",
    experience: "Wine tasting",
  },
  {
    author: {
      name: "Michael Chen",
      handle: "@michaelchen",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop",
      timeAgo: "1w",
      translation: "Translation",
    },
    content:
      "Celebrated our anniversary here and it was perfect! The ambiance, the food, and the service were all exceptional. Highly recommend the chef's special.",
    image:
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGluaW5nfGVufDB8MHwwfHx8Mg%3D%3D",
    experience: "Anniversary dinner",
  },
];


const EVENTS = [
  {
    tag: "Musical Event",
    img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1000&q=80",
  },
  {
    tag: "Live Event",
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000&q=80",
  },
  {
    tag: "Wine Tasting",
    img: "https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?w=1000&q=80",
  },
  {
    tag: "Meetup",
    img: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?w=1000&q=80",
  },
];

const EventCard: React.FC<{ tag: string; img: string }> = ({ tag, img }) => (
  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
    <div className="relative">
      <img src={img} alt={tag} className="h-56 w-full rounded-t-2xl object-cover" />
      {/* tag chip */}
      <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-1 text-xs font-medium shadow">
        {tag}
      </span>
      {/* lock */}
      <span className="absolute right-3 top-3 rounded-full bg-black/50 p-1 text-white">
        <FiLock size={14} />
      </span>
      {/* carousel dots on image */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={`h-1.5 w-1.5 rounded-full ${i === 2 ? "bg-white" : "bg-white/60"}`}
          />
        ))}
      </div>
    </div>

    <div className="p-4">
      <h3 className="truncate text-[15px] font-semibold leading-tight">
        Sunday Groove 07.16
      </h3>

      <div className="mt-2 space-y-1 text-sm text-gray-700">
        <div className="flex items-center gap-2">
          <FiMapPin className="shrink-0 text-blue-600" /> 102 E tempor, Bloomington, IN 47408
        </div>
        <div className="flex items-center gap-2">
          <FiCalendar className="shrink-0 text-blue-600" /> Jan 15–Jan 20
        </div>
        <div className="flex items-center gap-2">
          <FiClock className="shrink-0 text-blue-600" /> 7:00 PM – 11:00 PM
        </div>
      </div>
    </div>
  </div>
);



const navItems = ['Home', 'Events', 'Jobs', 'News', 'Projects', 'Invite', 'Subscription', 'Members'] as const;

const mockJobs: Job[] = [
  {
    id: "1",
    title: "Finance Associate",
    city: "Bloomington, IN",
    type: JOB_TYPES[0],
    benefits: ["Health insurance"],
  },
  {
    id: "2",
    title: "Tasting Room Attendant",
    city: "Bloomington, IN",
    type: JOB_TYPES[0],
    benefits: ["Health insurance"],
  },
  {
    id: "3",
    title: "Wine Consultant",
    city: "Bloomington, IN",
    type: JOB_TYPES[0],
    benefits: ["Health insurance"],
  },
  {
    id: "4",
    title: "E-Commerce and Wine Club Coordinator",
    city: "Bloomington, IN",
    type: JOB_TYPES[1],
    benefits: ["Health insurance"],
  },

];




export function BusinessDetail({ businessId, onBack }: BusinessDetailProps) {
  const [isFollowing, setIsFollowing] = useState(false);

  const [activeTab, setActiveTab] = useState<'Home' | 'Events' | 'Jobs' | 'News' | 'Projects' | 'Invite' | 'Subscription' | 'Members'>('Home');


  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    }
  };

  const handleTabChange = (tabName: string) => {
    setActiveTab(tabName);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? "fill-yellow-400 text-yellow-400"
            : i < rating
            ? "fill-yellow-400 text-yellow-400"
            : "text-gray-300"
        }`}
      />
    ));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Events':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
              {EVENTS.map((e) => (
                <EventCard key={e.tag} tag={e.tag} img={e.img} />
              ))}
            </div>
          </div>
        );
      case 'Home':
      default:
        return (
          <div className="space-y-6">
            {mockPosts.map((post, index) => (
              <BusinessPost
                key={index}
                author={post.author}
                content={post.content}
                image={post.image}
                experience={post.experience}
              />
            ))}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8fa]">
      {/* Cover with inline logo + title chip */}
      <div className="relative">
        <img
          src={mockBusiness.bannerImage}
          alt=""
          className="h-64 w-full rounded-2xl object-cover"
        />
        {/* Dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>
        
        <div className="absolute left-0 bottom-0 flex items-center ml-20 z-10">
          <span className="rounded-md px-3 py-1 mb-2 text-xl font-bold ml-6 text-white drop-shadow-lg">
            {mockBusiness.name}
          </span>
        </div>
        {/* half inside the image, half outside */}
        <div className="absolute left-2 bottom-2 translate-y-1/2 z-20 flex items-center gap-4">
          <img
            src={eventDp}
            alt=""
            className="h-24 w-24 rounded-xl border-4 border-white object-cover shadow-md"
          />
        </div>
      </div>

      {/* Meta row + actions (one line, like Figma) */}
      <div className="container mx-auto flex flex-wrap items-center gap-1 px-4 ml-20">
        <div className="flex flex-wrap ml-5 items-center gap-1 text-sm text-gray-700">
          <span className="inline-flex items-center">🍽️ {mockBusiness.category}</span>
          <span>•</span>
          <span>{mockBusiness.cuisine}</span>
          <span>•</span>
          <span className="inline-flex items-center gap-1 text-green-600">
            <span className="inline-block h-2 w-2 rounded-full bg-green-600" /> {mockBusiness.status}
          </span>
          <span>•</span>
          <span className="font-medium">{mockBusiness.rating}</span>
          <span className="text-yellow-500">★★★★★</span>
          <a href="#" className="underline">{mockBusiness.reviewCount} reviews</a>
        </div>

        <div className="mt-3 ml-36 flex flex-wrap gap-1">
          <button 
            onClick={handleFollow}
            className="flex h-10 items-center gap-1 rounded-md bg-blue-600 px-4 text-sm font-semibold text-white"
          >
            <Plus size={14} /> {isFollowing ? 'Following' : 'Follow'}
          </button>
          <button className="flex h-10 items-center gap-1 rounded-md border border-blue-600 bg-white px-4 text-sm font-semibold text-blue-600">
            <MessageCircle size={18} className="text-purple-500" /> Chat
          </button>
          <button className="flex h-10 items-center gap-1 rounded-md border border-blue-600 bg-white px-4 text-sm font-semibold text-blue-600">
            <Phone size={18} /> Call
          </button>
          <button className="flex h-10 items-center gap-1 rounded-md border border-blue-600 bg-white px-4 text-sm font-semibold text-blue-600">
            <Share2 size={18} /> Share
          </button>
        </div>
      </div>

      {/* Tabs pill bar */}
      <div className="container mx-auto mt-5 px-4">
        <div className="flex justify-center">
          <div className="flex flex-wrap items-center gap-1 rounded-full bg-gray-100 px-3 py-2">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleTabChange(item.name)}
                className={`h-8 rounded-full px-3 text-sm font-medium leading-none ${
                  activeTab === item.name
                    ? "bg-white text-blue-600 shadow"
                    : "text-gray-700 hover:text-gray-900"
                }`}
              >
                {item.name}
              </button>
            ))}

          </div>
        </div>
      </div>


      {/* Main Content */}

      <div className="container mx-auto mt-6 px-4 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Tab Content */}
          <div className="lg:col-span-2">
            {renderTabContent()}

      <div className={`px-4 py-8 ${activeTab === 'News' ? '' : 'max-w-7xl mx-auto'}`}>
        {activeTab === 'News' ? (
          // Full-width layout for News
          <div className="w-full">
            <BusinessNews businessId={businessId} />

          </div>
        ) : (
          // 2-column layout for other tabs
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - User Content */}
            <div className="lg:col-span-2 space-y-6">
              {activeTab === 'Home' && (
                <>
                  {mockPosts.map((post, index) => (
                    <BusinessPost
                      key={index}
                      author={post.author}
                      content={post.content}
                      image={post.image}
                      experience={post.experience}
                    />
                  ))}
                </>
              )}
              {activeTab === 'Jobs' && (
                <BusinessJobsTab businessId={businessId || '1'} jobs={mockJobs} />
              )}
            </div>

            {/* Right Column - Business Info */}
            <div className="space-y-4 sticky top-20">
            {/* About Section */}
            <Card>
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">{mockBusiness.about}</p>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  Read More
                </Button>
              </CardContent>
            </Card>

            {/* Additional Information */}
            <Card>
              <CardHeader>
                <CardTitle>Additional information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gray-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Address</p>
                    <p className="text-gray-600">{mockBusiness.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gray-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">
                      Hours of operation
                    </p>
                    <p className="text-gray-600">{mockBusiness.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gray-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <p className="text-gray-600">{mockBusiness.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ChefHat className="w-5 h-5 text-gray-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Cuisines</p>
                    <p className="text-gray-600">{mockBusiness.cuisines}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <List className="w-5 h-5 text-gray-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Menu</p>
                    <div className="mt-2 relative">
                      <img
                        src={mockBusiness.menu.image}
                        alt="Menu preview"
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <Button className="absolute inset-0 m-auto w-fit h-fit">
                        View Menu
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Share2 className="w-5 h-5 text-gray-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Socials</p>
                    <div className="flex gap-2 mt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 p-0 bg-blue-600 text-white border-blue-600"
                      >
                        f
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 p-0 bg-gradient-to-r from-pink-500 to-orange-500 text-white border-pink-500"
                      >
                        📷
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 p-0 bg-black text-white border-black"
                      >
                        X
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews Section */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Reviews</CardTitle>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{mockBusiness.rating}</span>
                    {renderStars(mockBusiness.rating)}
                    <span className="text-blue-600 underline cursor-pointer">
                      {mockBusiness.reviewCount} reviews
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={mockReview.author.avatar} />
                      <AvatarFallback>
                        {mockReview.author.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-900">
                          {mockReview.author.name}
                        </span>
                        <span className="text-sm text-gray-500">
                          {mockReview.author.timeAgo} •{" "}
                          {mockReview.author.translation}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 mb-2">
                        {renderStars(mockReview.rating)}
                        <span className="font-semibold">
                          {mockReview.rating}
                        </span>
                      </div>
                      <p className="text-gray-700">{mockReview.content}</p>
                    </div>
                  </div>
                </div>
                <Button
                  variant="link"
                  className="p-0 h-auto text-blue-600 mt-4"
                >
                  All reviews
                </Button>
              </CardContent>
            </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

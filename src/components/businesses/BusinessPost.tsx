import React, { useState } from "react";
import {
  BadgeCheckIcon,
  EllipsisIcon,
  HeartIcon,
  MessageCircleIcon,
  RepeatIcon,
  SendIcon,
  UserPlusIcon,
  Clock,
  Utensils,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { FiHeart, FiMessageCircle, FiRepeat, FiSend } from "react-icons/fi";

interface BusinessPostProps {
  author: {
    name: string;
    handle: string;
    avatar: string;
    verified?: boolean;
    timeAgo: string;
    translation?: string;
  };
  content: string;
  image?: string;
  experience?: string;
  likes?: number;
  comments?: number;
  shares?: number;
  sends?: number;
}

export function BusinessPost({
  author,
  content,
  image,
  experience,
  likes = 0,
  comments = 0,
  shares = 0,
  sends = 0,
}: BusinessPostProps) {
  const [liked, setLiked] = useState(false);
  const [openChat, setOpenChat] = useState(false);
  return (
    <Card className="w-full p-0 overflow-hidden bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-shadow antialiased">
      <div className="flex items-center justify-between pt-6 pb-4 px-6">
        {/* Left: Avatar and user info */}
        <div className="flex items-center gap-4 min-w-0">
          <Avatar className="ring-blue-100 w-14 h-14 shadow-sm ">
            <AvatarImage src={author.avatar} alt={author.name} />
            <AvatarFallback className="text-xs font-semibold bg-blue-100 text-blue-700 !rounded-lg">
              {author.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-bold text-base text-gray-500 truncate antialiased">
                {author.name}
              </span>
              {author.verified && (
                <BadgeCheckIcon className="w-4 h-4 fill-blue-500 stroke-white drop-shadow-sm" />
              )}
            </div>
            <div className="flex items-center  gap-1 text-sm text-gray-500">
              <span className="truncate antialiased">{author.handle}</span>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span className="antialiased">{author.timeAgo}</span>
              </div>
            </div>
          </div>
        </div>

        <HiOutlineDotsVertical />
      </div>

      <CardContent className="space-y-4 text-base pt-0 px-6">
        {image && (
          <div className="rounded-lg overflow-hidden shadow-lg border border-gray-100">
            <img
              src={image}
              alt="Post content"
              className="aspect-video w-full object-cover"
            />
          </div>
        )}
        <p className="text-gray-900 leading-relaxed antialiased">
          {content.split(" ").map((word, index) => {
            if (word.startsWith("#")) {
              return (
                <a
                  key={index}
                  href="#"
                  className="text-blue-600 hover:text-blue-700 font-medium transition-smooth antialiased"
                >
                  {word}
                </a>
              );
            }
            return word + " ";
          })}
        </p>
      </CardContent>

      <CardFooter className="flex items-center justify-between px-6 pb-6 ">
        <div className="flex items-center gap-5">
          {/* Like Button */}
          <button
            onClick={() => setLiked(!liked)}
            className="transition-colors"
          >
            <FiHeart
              size={25}
              className={liked ? "text-red-500" : "text-gray-600"}
            />
          </button>

          {/* Chat Button */}
          <button
            onClick={() => setOpenChat(!openChat)}
            className="transition-colors"
          >
            <FiMessageCircle
              size={26}
              className={openChat ? "text-blue-500" : "text-gray-600"}
            />
          </button>

          {/* Send Button */}
          <button
            onClick={() => alert("Send action triggered")}
            className="transition-colors"
          >
            <FiSend size={25} className="text-gray-600" />
          </button>
        </div>
      </CardFooter>
    </Card>
  );
}

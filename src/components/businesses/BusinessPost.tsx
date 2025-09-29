import React, { useState } from 'react';
import {
  BadgeCheckIcon,
  EllipsisIcon,
  HeartIcon,
  MessageCircleIcon,
  RepeatIcon,
  SendIcon,
  UserPlusIcon,
  Clock,
  Utensils
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { cn } from '@/lib/utils';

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
  sends = 0
}: BusinessPostProps) {
  const [liked, setLiked] = useState(false);

  return (
    <Card className='w-full p-0 overflow-hidden bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-shadow antialiased'>
      <div className="flex items-center justify-between pt-6 pb-4 px-6">
        {/* Left: Avatar and user info */}
        <div className="flex items-center gap-4 min-w-0">
          <Avatar className='ring-2 ring-blue-100 w-12 h-12 shadow-sm'>
            <AvatarImage src={author.avatar} alt={author.name} />
            <AvatarFallback className='text-xs font-semibold bg-blue-100 text-blue-700'>
              {author.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className='flex flex-col min-w-0'>
            <div className='flex items-center gap-2'>
              <span className='font-bold text-base text-gray-900 truncate antialiased'>{author.name}</span>
              {author.verified && <BadgeCheckIcon className='w-4 h-4 fill-blue-500 stroke-white drop-shadow-sm' />}
            </div>
            <div className="flex items-center  gap-1 text-sm text-gray-600">
              <span className='truncate antialiased'>{author.handle}</span>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span className="antialiased">{author.timeAgo}</span>
              </div>
              {author.translation && (
                <>
                  <span>•</span>
                  <span className="antialiased">{author.translation}</span>
                </>
              )}
              {experience && (
                <>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Utensils className="w-3 h-3" />
                    <span className="antialiased">{experience}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
        {/* Right: Follow and menu */}
        <div className='flex items-center gap-3'>
          <Button variant='outline' size='sm' className='px-4 py-2 text-sm font-medium border-blue-200 text-blue-700 hover:bg-blue-50 hover:text-blue-800 hover:shadow-sm rounded-xl transition-smooth antialiased shadow-sm'>
            <UserPlusIcon className='mr-2 w-4 h-4' />
            Follow
          </Button>
          <Button variant='ghost' size='icon' aria-label='More options' className="hover:bg-gray-100 hover:shadow-sm rounded-xl antialiased">
            <EllipsisIcon className='w-5 h-5 text-gray-600' />
          </Button>
        </div>
      </div>
      
      <CardContent className='space-y-4 text-base pt-0 px-6'>
        <p className="text-gray-900 leading-relaxed antialiased">
          {content.split(' ').map((word, index) => {
            if (word.startsWith('#')) {
              return (
                <a key={index} href='#' className='text-blue-600 hover:text-blue-700 font-medium transition-smooth antialiased'>
                  {word}
                </a>
              )
            }
            return word + ' '
          })}
        </p>
        
        {image && (
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100">
            <img
              src={image}
              alt='Post content'
              className='aspect-video w-full object-cover'
            />
          </div>
        )}
      </CardContent>
      
      <CardFooter className='flex items-center justify-between px-6 pb-6 pt-4'>
        <div className="flex items-center gap-1">
          <Button 
            variant='ghost' 
            size='sm' 
            onClick={() => setLiked(!liked)}
            className="flex items-center gap-2 hover:bg-red-50 hover:shadow-sm rounded-xl transition-smooth antialiased"
          >
            <HeartIcon className={cn('w-5 h-5', liked ? 'fill-red-500 stroke-red-500 drop-shadow-sm' : 'stroke-gray-600')} />
            <span className="text-sm font-medium text-gray-700 antialiased">
              {likes > 1000 ? `${(likes / 1000).toFixed(1)}K` : likes}
            </span>
          </Button>
          <Button 
            variant='ghost' 
            size='sm'
            className="flex items-center gap-2 hover:bg-blue-50 hover:shadow-sm rounded-xl transition-smooth antialiased"
          >
            <MessageCircleIcon className='w-5 h-5 stroke-gray-600' />
            <span className="text-sm font-medium text-gray-700 antialiased">
              {comments > 1000 ? `${(comments / 1000).toFixed(1)}K` : comments}
            </span>
          </Button>
          <Button 
            variant='ghost' 
            size='sm'
            className="flex items-center gap-2 hover:bg-green-50 hover:shadow-sm rounded-xl transition-smooth antialiased"
          >
            <RepeatIcon className='w-5 h-5 stroke-gray-600' />
            <span className="text-sm font-medium text-gray-700 antialiased">
              {shares > 1000 ? `${(shares / 1000).toFixed(1)}K` : shares}
            </span>
          </Button>
          <Button 
            variant='ghost' 
            size='sm'
            className="flex items-center gap-2 hover:bg-gray-50 hover:shadow-sm rounded-xl transition-smooth antialiased"
          >
            <SendIcon className='w-5 h-5 stroke-gray-600' />
            <span className="text-sm font-medium text-gray-700 antialiased">
              {sends > 1000 ? `${(sends / 1000).toFixed(1)}K` : sends}
            </span>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
} 
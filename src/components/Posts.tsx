import { useState } from 'react'
import {
  BadgeCheckIcon,
  EllipsisIcon,
  HeartIcon,
  MessageCircleIcon,
  RepeatIcon,
  SendIcon,
  UserPlusIcon,
  Clock
} from 'lucide-react'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

// Sample posts data
const postsData = [
  {
    id: 1,
    user: {
      name: 'Community Hub',
      handle: '@communityhub',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&h=150&q=80',
      verified: true
    },
    content: 'Our monthly park cleanup is this Saturday! Join us in making our green spaces beautiful again. Meet at the main entrance at 9 AM. #CommunityCleanup #Volunteer #GreenSpaces',
    image: 'https://images.unsplash.com/photo-1658731087975-9a045b39f5d1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    timeAgo: '2h ago',
    likes: 210,
    comments: 45,
    shares: 110,
    sends: 25
  },
  {
    id: 2,
    user: {
      name: 'Local Arts Collective',
      handle: '@localartsco',
      avatar: 'https://images.unsplash.com/photo-1517430491823-38e55c3c0a5a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&h=150&q=80',
      verified: true
    },
    content: 'Don\'t miss our "Art in the Park" event next Sunday! Featuring local artists, live music, and food trucks. A perfect day out for the family. #LocalArt #CommunityEvent #SupportLocal',
    image: 'https://images.unsplash.com/photo-1616895427680-f56afcea2390?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXJ0JTIwaW4lMjB0aGUlMjBwYXJrfGVufDB8MHwwfHx8Mg%3D%3D',
    timeAgo: '4h ago',
    likes: 890,
    comments: 234,
    shares: 145,
    sends: 67
  },
  {
    id: 3,
    user: {
      name: 'Neighborhood Watch',
      handle: '@neighborwatch',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&h=150&q=80',
      verified: false
    },
    content: 'Reminder: Our monthly meeting is this Tuesday at 7 PM at the community center. We will be discussing recent safety initiatives. All residents are welcome! #NeighborhoodWatch #CommunitySafety #Meeting',
    image: 'https://images.unsplash.com/photo-1593007791459-4b05e1158229?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FmZXR5JTIwaW5pdGlhdGl2ZXN8ZW58MHwwfDB8fHwy',
    timeAgo: '6h ago',
    likes: 156,
    comments: 89,
    shares: 23,
    sends: 44
  },
  {
    id: 4,
    user: {
      name: 'Tech Together Club',
      handle: '@techtogether',
      avatar: 'https://images.unsplash.com/photo-1592503254580-b28666579308?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&h=150&q=80',
      verified: true
    },
    content: 'Our next free coding workshop is on Saturday! This month, we\'re diving into web development basics. No experience needed, just bring your laptop. #CodingWorkshop #CommunityLearning #Tech',
    image: 'https://images.unsplash.com/photo-1580982333389-cca46f167381?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29kaW5nJTIwd29ya3Nob3B8ZW58MHwwfDB8fHwy',
    timeAgo: '8h ago',
    likes: 432,
    comments: 156,
    shares: 230,
    sends: 89
  },
  {
    id: 5,
    user: {
      name: 'Green Thumb Gardeners',
      handle: '@greenthumb',
      avatar: 'https://images.unsplash.com/photo-1522204538341-7140411894d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&h=150&q=80',
      verified: false
    },
    content: 'It\'s planting season! We\'re organizing a community garden day this Sunday to get our plots ready. Let\'s grow together! #CommunityGarden #Gardening #LocalFood',
    image: 'https://images.unsplash.com/photo-1607163365613-c281acde5012?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGxhbnRpbmclMjBzZWFzb258ZW58MHwwfDB8fHwy',
    timeAgo: '12h ago',
    likes: 234,
    comments: 56,
    shares: 123,
    sends: 23
  }
];

function PostItem({ post }: { post: typeof postsData[0] }) {
  const [liked, setLiked] = useState<boolean>(false)

  return (
    <Card className='w-full p-0 overflow-hidden bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-shadow antialiased'>
      <div className="flex items-center justify-between pt-6 pb-4 px-6">
        {/* Left: Avatar and user info */}
        <div className="flex items-center gap-4 min-w-0">
          <Avatar className='ring-2 ring-blue-100 w-12 h-12 shadow-sm'>
            <AvatarImage src={post.user.avatar} alt={post.user.name} />
            <AvatarFallback className='text-xs font-semibold bg-blue-100 text-blue-700'>
              {post.user.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className='flex flex-col min-w-0'>
            <div className='flex items-center gap-2'>
              <span className='font-bold text-base text-gray-900 truncate antialiased'>{post.user.name}</span>
              {post.user.verified && <BadgeCheckIcon className='w-4 h-4 fill-blue-500 stroke-white drop-shadow-sm' />}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className='truncate antialiased'>{post.user.handle}</span>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span className="antialiased">{post.timeAgo}</span>
              </div>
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
          {post.content.split(' ').map((word, index) => {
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
        
        {post.image && (
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100">
            <img
              src={post.image}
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
              {post.likes > 1000 ? `${(post.likes / 1000).toFixed(1)}K` : post.likes}
            </span>
          </Button>
          <Button 
            variant='ghost' 
            size='sm'
            className="flex items-center gap-2 hover:bg-blue-50 hover:shadow-sm rounded-xl transition-smooth antialiased"
          >
            <MessageCircleIcon className='w-5 h-5 stroke-gray-600' />
            <span className="text-sm font-medium text-gray-700 antialiased">
              {post.comments > 1000 ? `${(post.comments / 1000).toFixed(1)}K` : post.comments}
            </span>
          </Button>
          <Button 
            variant='ghost' 
            size='sm'
            className="flex items-center gap-2 hover:bg-green-50 hover:shadow-sm rounded-xl transition-smooth antialiased"
          >
            <RepeatIcon className='w-5 h-5 stroke-gray-600' />
            <span className="text-sm font-medium text-gray-700 antialiased">
              {post.shares > 1000 ? `${(post.shares / 1000).toFixed(1)}K` : post.shares}
            </span>
          </Button>
          <Button 
            variant='ghost' 
            size='sm'
            className="flex items-center gap-2 hover:bg-gray-50 hover:shadow-sm rounded-xl transition-smooth antialiased"
          >
            <SendIcon className='w-5 h-5 stroke-gray-600' />
            <span className="text-sm font-medium text-gray-700 antialiased">
              {post.sends > 1000 ? `${(post.sends / 1000).toFixed(1)}K` : post.sends}
            </span>
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

export function Posts() {
  return (
    <div className="flex flex-col gap-6">
      {postsData.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  )
} 
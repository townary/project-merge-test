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

export function Post() {
  const [liked, setLiked] = useState<boolean>(true)

  return (
    <Card className='w-full p-0 overflow-hidden bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-shadow antialiased'>
      <div className="flex items-center justify-between pt-6 pb-4 px-6">
        {/* Left: Avatar and user info */}
        <div className="flex items-center gap-4 min-w-0">
          <Avatar className='ring-2 ring-blue-100 w-12 h-12 shadow-sm'>
            <AvatarImage src='https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png' alt='Philip George' />
            <AvatarFallback className='text-xs font-semibold bg-blue-100 text-blue-700'>PG</AvatarFallback>
          </Avatar>
          <div className='flex flex-col min-w-0'>
            <div className='flex items-center gap-2'>
              <span className='font-bold text-base text-gray-900 truncate antialiased'>Philip George</span>
              <BadgeCheckIcon className='w-4 h-4 fill-blue-500 stroke-white drop-shadow-sm' />
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className='truncate antialiased'>@philip20</span>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span className="antialiased">2h ago</span>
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
          Lost in the colors of the night 🌌✨ Sometimes the blur reveals more than clarity.{' '}
          <a href='#' className='text-blue-600 hover:text-blue-700 font-medium transition-smooth antialiased'>
            #AbstractVibes
          </a>{' '}
          <a href='#' className='text-blue-600 hover:text-blue-700 font-medium transition-smooth antialiased'>
            #Dreamscape
          </a>{' '}
          <a href='#' className='text-blue-600 hover:text-blue-700 font-medium transition-smooth antialiased'>
            #VisualPoetry
          </a>
        </p>
        
        <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
          <img
            src='https://cdn.shadcnstudio.com/ss-assets/components/card/image-6.png?width=350&format=auto'
            alt='Abstract night colors'
            className='aspect-video w-full object-cover hover:scale-105 transition-transform duration-300'
          />
        </div>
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
            <span className="text-sm font-medium text-gray-700 antialiased">2.1K</span>
          </Button>
          <Button 
            variant='ghost' 
            size='sm'
            className="flex items-center gap-2 hover:bg-blue-50 hover:shadow-sm rounded-xl transition-smooth antialiased"
          >
            <MessageCircleIcon className='w-5 h-5 stroke-gray-600' />
            <span className="text-sm font-medium text-gray-700 antialiased">1.4K</span>
          </Button>
          <Button 
            variant='ghost' 
            size='sm'
            className="flex items-center gap-2 hover:bg-green-50 hover:shadow-sm rounded-xl transition-smooth antialiased"
          >
            <RepeatIcon className='w-5 h-5 stroke-gray-600' />
            <span className="text-sm font-medium text-gray-700 antialiased">669</span>
          </Button>
          <Button 
            variant='ghost' 
            size='sm'
            className="flex items-center gap-2 hover:bg-gray-50 hover:shadow-sm rounded-xl transition-smooth antialiased"
          >
            <SendIcon className='w-5 h-5 stroke-gray-600' />
            <span className="text-sm font-medium text-gray-700 antialiased">1.1K</span>
          </Button>
        </div>
        
      </CardFooter>
    </Card>
  )
} 
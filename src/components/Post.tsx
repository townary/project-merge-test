import { useState } from 'react'
import {
  BadgeCheckIcon,
  EllipsisIcon,
  HeartIcon,
  MessageCircleIcon,
  RepeatIcon,
  SendIcon,
  UserPlusIcon
} from 'lucide-react'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export function Post() {
  const [liked, setLiked] = useState<boolean>(true)

  return (
    <Card className='w-full p-0 overflow-hidden'>
      <div className="flex items-center justify-between pt-6 pb-2 px-6">
        {/* Left: Avatar and user info */}
        <div className="flex items-center gap-3 min-w-0">
          <Avatar className='ring-2 ring-sky-500 w-12 h-12'>
            <AvatarImage src='https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png' alt='Hallie Richards' />
            <AvatarFallback className='text-xs'>PG</AvatarFallback>
          </Avatar>
          <div className='flex flex-col min-w-0'>
            <div className='flex items-center gap-1'>
              <span className='font-semibold text-base truncate'>Philip George</span>
              <BadgeCheckIcon className='size-4 fill-sky-600 stroke-white dark:fill-sky-400' />
            </div>
            <span className='text-muted-foreground text-sm truncate'>@philip20</span>
          </div>
        </div>
        {/* Right: Follow and menu */}
        <div className='flex items-center gap-2'>
          <Button variant='outline' size='sm' className='px-4 py-2 text-base'>
            <UserPlusIcon className='mr-2' />Follow
          </Button>
          <Button variant='ghost' size='icon' aria-label='Toggle menu'>
            <EllipsisIcon className='size-5' />
          </Button>
        </div>
      </div>
      <CardContent className='space-y-6 text-base pt-0 px-6'>
        <img
          src='https://cdn.shadcnstudio.com/ss-assets/components/card/image-6.png?width=350&format=auto'
          alt='Banner'
          className='aspect-video w-full rounded-2xl object-cover mb-2'
        />
        <p>
          Lost in the colors of the night 🌌✨ Sometimes the blur reveals more than clarity.{' '}
          <a href='#' className='text-sky-600 dark:text-sky-400'>
            #AbstractVibes
          </a>{' '}
          <a href='#' className='text-sky-600 dark:text-sky-400'>
            #Dreamscape
          </a>{' '}
          <a href='#' className='text-sky-600 dark:text-sky-400'>
            #VisualPoetry
          </a>
        </p>
      </CardContent>
      <CardFooter className='flex items-center gap-1 px-6 pb-4'>
        <Button variant='ghost' size='sm' onClick={() => setLiked(!liked)}>
          <HeartIcon className={cn('size-4', liked && 'fill-destructive stroke-destructive')} />
          2.1K
        </Button>
        <Button variant='ghost' size='sm'>
          <MessageCircleIcon className='size-4' />
          1.4K
        </Button>
        <Button variant='ghost' size='sm'>
          <RepeatIcon className='size-4' />
          669
        </Button>
        <Button variant='ghost' size='sm'>
          <SendIcon className='size-4' />
          1.1K
        </Button>
      </CardFooter>
    </Card>
  )
} 
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Image, Camera, Paperclip, Hash, AtSign, Smile, Globe } from 'lucide-react'

export function AddPost() {
  return (
    <div className="bg-card border border-border rounded-xl shadow-md p-6 flex flex-col gap-4">
      {/* Top row: avatar + input */}
      <div className="flex items-center gap-3">
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="User avatar"
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-1 relative">
          <Input
            type="text"
            placeholder="Share something..."
            className="rounded-full bg-muted/60 border border-border pl-5 pr-10 text-base"
          />
          <Smile className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5 cursor-pointer" />
        </div>
      </div>
      {/* Divider */}
      <div className="border-t border-border" />
      {/* Action row */}
      <div className="flex items-center gap-2 flex-wrap px-1">
        <Button variant="ghost" className="flex items-center gap-1 px-2 py-1 text-sm font-normal text-muted-foreground">
          <Image className="w-5 h-5 text-primary" /> Image
        </Button>
        <Button variant="ghost" className="flex items-center gap-1 px-2 py-1 text-sm font-normal text-muted-foreground">
          <Camera className="w-5 h-5 text-green-600" /> Video
        </Button>
        <Button variant="ghost" className="flex items-center gap-1 px-2 py-1 text-sm font-normal text-muted-foreground">
          <Paperclip className="w-5 h-5 text-yellow-600" /> Attachment
        </Button>
        <Button variant="ghost" className="flex items-center gap-1 px-2 py-1 text-sm font-normal text-muted-foreground">
          <Hash className="w-5 h-5 text-red-600" /> Hashtag
        </Button>
        <Button variant="ghost" className="flex items-center gap-1 px-2 py-1 text-sm font-normal text-muted-foreground">
          <AtSign className="w-5 h-5 text-blue-600" /> Mention
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-1 px-2 py-1 text-sm font-normal text-muted-foreground">
              <Globe className="w-5 h-5 text-muted-foreground" /> Public
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Public</DropdownMenuItem>
            <DropdownMenuItem>Friends</DropdownMenuItem>
            <DropdownMenuItem>Only Me</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
} 
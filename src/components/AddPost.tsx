import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Image, Camera, Paperclip, Hash, Smile, Globe, Send, Users, Lock } from 'lucide-react'

export function AddPost() {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-shadow p-6 flex flex-col gap-4 antialiased">
      {/* Top row: avatar + input */}
      <div className="flex items-center gap-4">
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="User avatar"
          className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-100 shadow-sm"
        />
        <div className="flex-1 relative">
          <Input
            type="text"
            placeholder="What's on your mind, Kranthi?"
            className="rounded-full bg-gray-50 border border-gray-200 pl-6 pr-12 text-base h-12 focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:shadow-md transition-smooth antialiased text-gray-900 placeholder:text-gray-600 shadow-sm"
          />
          <Smile className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 cursor-pointer hover:text-gray-700 hover:scale-110 transition-all" />
        </div>
      </div>
      
      {/* Divider */}
      <div className="border-t border-gray-100" />
      
      {/* Action row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 flex-wrap">
          <Button variant="ghost" className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm rounded-xl transition-smooth antialiased">
            <Image className="w-6 h-6 text-blue-500" /> 
            Photo
          </Button>
          <Button variant="ghost" className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm rounded-xl transition-smooth antialiased">
            <Camera className="w-6 h-6 text-green-500" /> 
            Video
          </Button>
          <Button variant="ghost" className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm rounded-xl transition-smooth antialiased">
            <Paperclip className="w-6 h-6 text-orange-500" /> 
            File
          </Button>
          <Button variant="ghost" className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm rounded-xl transition-smooth antialiased">
            <Hash className="w-6 h-6 text-purple-500" /> 
            Tag
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm rounded-xl transition-smooth antialiased">
                <Globe className="w-6 h-6 text-gray-600" /> 
                Public
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 antialiased shadow-lg">
              <DropdownMenuItem className="flex items-center gap-2 text-gray-800 antialiased">
                <Globe className="w-4 h-4" />
                Public
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-2 text-gray-800 antialiased">
                <Users className="w-4 h-4" />
                Friends
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-2 text-gray-800 antialiased">
                <Lock className="w-4 h-4" />
                Only Me
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        {/* Post Button */}
        <Button className="bg-blue-600 hover:bg-blue-700 hover:shadow-md text-white font-semibold px-6 py-2 rounded-xl transition-smooth flex items-center gap-2 shadow-sm antialiased">
          <Send className="w-4 h-4" />
          Post
        </Button>
      </div>
    </div>
  )
} 
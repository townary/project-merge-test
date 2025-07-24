import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Filter, Search, Mic } from 'lucide-react'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuGroup
} from '@/components/animate-ui/radix/dropdown-menu'
import { useState } from 'react'

export function Header() {
  // State for filter options
  const [feedFilters, setFeedFilters] = useState({
    videos: false,
    photos: false,
    recentPosts: false
  })

  const handleFilterChange = (filter: keyof typeof feedFilters, checked: boolean) => {
    setFeedFilters(prev => ({
      ...prev,
      [filter]: checked
    }))
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-5 gap-15">
        
        
        {/* Center - Navigation Buttons */}
        <nav className="flex items-center gap-16 px-20">
          <Button variant="ghost" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            For You
          </Button>
          <Button variant="ghost" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Following
          </Button>
          <Button variant="ghost" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Discover
          </Button>
          
          {/* Filter Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="ml-4 text-muted-foreground hover:text-primary transition-colors">
                <Filter className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Filter Feed</DropdownMenuLabel>
              <DropdownMenuSeparator />
              
              <DropdownMenuGroup>
                <DropdownMenuLabel className="text-xs text-muted-foreground font-normal">Feed Type</DropdownMenuLabel>
                <DropdownMenuCheckboxItem
                  checked={feedFilters.videos}
                  onCheckedChange={(checked) => handleFilterChange('videos', checked)}
                >
                  Videos
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={feedFilters.photos}
                  onCheckedChange={(checked) => handleFilterChange('photos', checked)}
                >
                  Photos
                </DropdownMenuCheckboxItem>
              </DropdownMenuGroup>
              
              <DropdownMenuSeparator />
              
              <DropdownMenuGroup>
                <DropdownMenuCheckboxItem
                  checked={feedFilters.recentPosts}
                  onCheckedChange={(checked) => handleFilterChange('recentPosts', checked)}
                >
                  Recent posts
                </DropdownMenuCheckboxItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
        
        {/* Right Side - Search Bar */}
        <div className="flex-1 flex justify-end">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Ask me anything"
              className="pl-10 pr-10 rounded-full bg-muted/60 border border-border focus:ring-2 focus:ring-primary text-sm w-full"
            />
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full hover:bg-muted"
            >
              <Mic className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
} 
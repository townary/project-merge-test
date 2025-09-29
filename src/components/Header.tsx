import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, Mic, Bell, MessageSquare, Settings, ChevronDown, ListFilter } from 'lucide-react'
import { useState } from 'react'
import { FilterSheet } from './FilterSheet'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator
} from "@/components/animate-ui/radix/dropdown-menu"

type SidebarState = 'open' | 'collapsed' | 'closed';

interface HeaderProps {
  sidebarState?: SidebarState;
}

export function Header({ sidebarState = 'open' }: HeaderProps) {
  const [activeTab, setActiveTab] = useState('for-you')

  // Adjust padding based on sidebar state
  const getHeaderPadding = () => {
    switch (sidebarState) {
      case 'collapsed':
      case 'closed':
        return 'px-8'; // More padding when sidebar is collapsed/closed
      default:
        return 'px-6'; // Default padding when sidebar is open
    }
  }

  return (
    <header className="border-b border-gray-200 sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/90 antialiased">
      <div className={`flex flex-row h-16 items-center  `}>
        
       
        {/* <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8 items-center">
          
         
          <div className="flex items-center justify-center max-w-2xl w-full">
            <nav className="flex items-center gap-8">
              <Button 
                variant="ghost" 
                onClick={() => setActiveTab('for-you')}
                className={`text-sm font-semibold px-4 py-2 rounded-xl transition-smooth antialiased ${
                  activeTab === 'for-you' 
                    ? 'text-blue-700 bg-blue-50 border border-blue-200 shadow-sm' 
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50 hover:shadow-sm'
                }`}
              >
                For You
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setActiveTab('following')}
                className={`text-sm font-semibold px-4 py-2 rounded-xl transition-smooth antialiased ${
                  activeTab === 'following' 
                    ? 'text-blue-700 bg-blue-50 border border-blue-200 shadow-sm' 
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50 hover:shadow-sm'
                }`}
              >
                Following
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setActiveTab('discover')}
                className={`text-sm font-semibold px-4 py-2 rounded-xl transition-smooth antialiased ${
                  activeTab === 'discover' 
                    ? 'text-blue-700 bg-blue-50 border border-blue-200 shadow-sm' 
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50 hover:shadow-sm'
                }`}
              >
                Discover
              </Button>
              
            
              <FilterSheet />
            </nav>
          </div>
          
          
          <div className="hidden lg:block">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input
                type="text"
                placeholder="Search with AI ✨"
                className="pl-11 pr-11 rounded-full bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:shadow-md text-sm h-10 w-full transition-smooth antialiased text-gray-900 placeholder:text-gray-500 shadow-sm"
              />
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full hover:bg-gray-100 hover:shadow-sm transition-smooth antialiased"
              >
                <Mic className="h-4 w-4 text-gray-500" />
              </Button>
            </div>
          </div>
          
        </div> */}


         {/* <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:g items-center">
           */}
         <div className="flex items-center gap-3 ml-2 mr-16">
                
                
                
                <div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="p-0 h-6 text-left font-semibold text-base text-gray-900 hover:bg-transparent flex items-center gap-2 transition-smooth antialiased">
                        Dubois County
                        <ChevronDown className="" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="antialiased">
                      <DropdownMenuItem className="text-gray-800 antialiased">Dubois County</DropdownMenuItem>
                      <DropdownMenuItem className="text-gray-800 antialiased">Other County</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <div className="text-gray-600 text-xs  font-medium antialiased">Jasper</div>
                </div>
              </div>
          <div className="w-2/3">
            <nav className="flex gap-2">
              <Button 
                variant="ghost" 
                onClick={() => setActiveTab('for-you')}
                className={`text-sm font-semibold flex-1 px-7 py-2 rounded-xl transition-smooth antialiased ${
                  activeTab === 'for-you' 
                    ? 'text-blue-700 bg-blue-50 border border-blue-200 shadow-sm' 
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50 hover:shadow-sm'
                }`}
              >
                For You
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setActiveTab('following')}
                className={`text-sm font-semibold flex-1 px-7 py-2 rounded-xl transition-smooth antialiased ${
                  activeTab === 'following' 
                    ? 'text-blue-700 bg-blue-50 border border-blue-200 shadow-sm' 
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50 hover:shadow-sm'
                }`}
              >
                Following
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setActiveTab('discover')}
                className={`text-sm font-semibold flex-1 px-7 py-2 rounded-xl transition-smooth antialiased ${
                  activeTab === 'discover' 
                    ? 'text-blue-700 bg-blue-50 border border-blue-200 shadow-sm' 
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50 hover:shadow-sm'
                }`}
              >
                Discover
              </Button>
              
              {/* Filter Sheet */}
              <FilterSheet />
            </nav>
          </div>
          
          
          <div className="  w-1/3">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input
                type="text"
                placeholder="Search with AI ✨"
                className="pl-11 pr-11 rounded-sm bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:shadow-md text-sm h-10 w-full transition-smooth antialiased text-gray-900 placeholder:text-gray-500 shadow-sm"
              />
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full hover:bg-gray-100 hover:shadow-sm transition-smooth antialiased"
              >
                <Mic className="h-4 w-4 text-gray-500" />
              </Button>
            </div>
          </div>
          
        {/* </div> */}
      </div>
    </header>
  )
} 
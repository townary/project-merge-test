import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, Mic, Bell, MessageSquare, Settings } from 'lucide-react'
import { useState } from 'react'
import { FilterSheet } from '../FilterSheet'

type SidebarState = 'open' | 'collapsed' | 'closed';

interface HeaderProps {
  sidebarState?: SidebarState;
}

export function HeaderEvents({ sidebarState = 'open' }: HeaderProps) {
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
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/90 antialiased">
      <div className={`flex h-16 items-center ${getHeaderPadding()}`}>
        
        {/* Layout matching the main content grid */}
        <div className="w-full   grid grid-cols-1 lg:grid-cols-4 gap-8 items-center">
          
          {/* Left side - Navigation centered within feed column */}
          <div className="flex items-center justify-around col-span-3  w-full">
            <nav className="flex justify-between  w-full">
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
              
              {/* Filter Sheet */}
              <FilterSheet  />
            </nav>
          </div>
          
          {/* Right side - Search Bar matching featured column width */}
          <div className="hidden lg:block col-span-1">
            <div className="relative -ml-2">
              <Search className="absolute left-4 top-1/2 rounded-none -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input
                type="text"
                placeholder="Search with AI ✨"
                className="pl-10 pr-11 rounded-none bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:shadow-md text-sm h-10 w-full transition-smooth antialiased text-gray-900 placeholder:text-gray-500 shadow-sm"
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
          
        </div>
      </div>
    </header>
  )
} 
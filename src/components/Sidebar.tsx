import * as React from "react"
import { Newspaper, Store, Briefcase, Users, Play, ChevronDown, ChevronLeft, X, Heart, MessageCircle, Globe, GitBranch } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator
} from "@/components/animate-ui/radix/dropdown-menu"

export const SIDEBAR_WIDTH = '18rem';
export const SIDEBAR_COLLAPSED_WIDTH = '4rem';
export const LEFT_NAV_WIDTH = '4rem';

type SidebarState = 'open' | 'collapsed' | 'closed';

interface AppSidebarProps {
  state: SidebarState;
  onStateChange: (state: SidebarState) => void;
}

const navItems = [
  { name: 'News Feed', icon: Newspaper, active: true },
  { name: 'Marketplace', icon: Store },
  { name: 'Jobs', icon: Briefcase },
  { name: 'Groups', icon: Users },
  { name: 'Watch', icon: Play },
]

const exploreCounty = [
  { name: 'Visit Dubois County', abbr: 'UD' },
  { name: 'Heart of Jasper', abbr: 'FT' },
  { name: 'Mentors of Youth', abbr: 'UP' },
  { name: 'Jasper City Hall', abbr: 'UP' },
]

// Static Left Navigation Component
function LeftNavigation() {
  return (
    <div 
      className="fixed top-0 left-0 z-40 flex flex-col h-screen bg-white border-r border-gray-200"
      style={{ width: LEFT_NAV_WIDTH }}
    >
      {/* Top Icon */}
      <div className="p-3 flex justify-center">
        <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
          <GitBranch className="w-5 h-5 text-yellow-600" />
        </div>
      </div>
      
      {/* Navigation Icons */}
      <div className="flex flex-col items-center space-y-4 py-6">
        {/* Heart with notification */}
        <div className="relative">
          <Button variant="ghost" size="icon" className="w-10 h-10 text-gray-600 hover:text-red-500 hover:bg-red-50">
            <Heart className="w-5 h-5" />
          </Button>
          <Badge className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full px-1.5 py-0.5 text-xs min-w-5 h-5 flex items-center justify-center">
            14
          </Badge>
        </div>
        
        {/* Message */}
        <Button variant="ghost" size="icon" className="w-10 h-10 text-gray-600 hover:text-blue-500 hover:bg-blue-50">
          <MessageCircle className="w-5 h-5" />
        </Button>
        
        {/* Groups */}
        <Button variant="ghost" size="icon" className="w-10 h-10 text-gray-600 hover:text-green-500 hover:bg-green-50">
          <Users className="w-5 h-5" />
        </Button>
        
        {/* Globe */}
        <Button variant="ghost" size="icon" className="w-10 h-10 text-gray-600 hover:text-blue-500 hover:bg-blue-50">
          <Globe className="w-5 h-5" />
        </Button>
      </div>
      
      {/* Profile Menu at Bottom */}
      <div className="mt-auto mb-4 px-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-12 h-12 rounded-full p-0 overflow-hidden hover:ring-2 hover:ring-blue-500 hover:ring-offset-2 transition-all">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" side="right" className="w-56">
            <DropdownMenuItem>
              <div className="flex items-center gap-3">
                <img
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt="Profile"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium">Kranthi</div>
                  <div className="text-sm text-gray-500">View profile</div>
                </div>
              </div>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Help & Support</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

export function AppSidebar({ state, onStateChange }: AppSidebarProps) {
  const handleMinimizeClick = () => {
    if (state === 'open') {
      onStateChange('collapsed');
    } else if (state === 'collapsed') {
      onStateChange('open');
    }
  };

  const handleDoubleClick = () => {
    onStateChange('closed');
  };

  if (state === 'closed') {
    return <LeftNavigation />;
  }

  const isCollapsed = state === 'collapsed';

  return (
    <>
      <LeftNavigation />
      <aside
        className={cn(
          "hidden md:flex flex-col min-h-screen fixed top-0 z-30 transition-all duration-300",
          isCollapsed ? "w-16 bg-transparent" : "w-80 bg-gray-50 border-r"
        )}
        style={{ 
          height: '100vh', 
          width: isCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH,
          left: LEFT_NAV_WIDTH
        }}
      >
        {/* Header Section */}
        <div className={cn(isCollapsed ? "p-2" : "px-4 py-6 border-b bg-white")}>
          <div className="flex items-center justify-between">
            {!isCollapsed && (
              <div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="p-0 h-auto text-left font-semibold text-xl text-gray-900 hover:bg-transparent flex items-center gap-2">
                      Dubois County
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    <DropdownMenuItem>Dubois County</DropdownMenuItem>
                    <DropdownMenuItem>Other County</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <div className="text-gray-600 text-sm mt-1">Jasper</div>
              </div>
            )}
            
            {/* Toggle/Close Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={handleMinimizeClick}
              onDoubleClick={handleDoubleClick}
              className={cn(
                "h-8 w-8 text-gray-500 hover:text-gray-700 rounded-lg transition-colors",
                isCollapsed ? "bg-white shadow-md hover:shadow-lg" : "hover:bg-gray-100"
              )}
              title={state === 'open' ? 'Minimize sidebar (double-click to close)' : 'Expand sidebar (double-click to close)'}
            >
              {state === 'open' ? (
                <ChevronLeft className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4 rotate-180" />
              )}
            </Button>
          </div>
        </div>
        
        {/* Main Navigation - only show when not collapsed */}
        {!isCollapsed && (
          <nav className="flex flex-col py-4 px-2">
            {navItems.map((item) => (
              <Button
                key={item.name}
                variant="ghost"
                className={cn(
                  "flex items-center rounded-lg mb-1 text-gray-700 font-medium transition-all justify-start px-4 py-3 text-left w-full",
                  item.active && "bg-blue-50 text-blue-600"
                )}
              >
                {item.name}
              </Button>
            ))}
            
            {/* See More */}
            <Button 
              variant="ghost" 
              className="flex items-center gap-3 justify-start px-4 py-3 text-left w-full rounded-lg mb-1 text-gray-700 font-medium"
            >
              <ChevronDown className="h-5 w-5" />
              See More
            </Button>
          </nav>
        )}
        
        {/* Explore County Section - only show when not collapsed */}
        {!isCollapsed && (
          <div className="px-4 py-4 flex-1">
            <h3 className="text-sm font-medium text-gray-600 mb-3">Explore County</h3>
            <div className="space-y-1">
              {exploreCounty.map((item) => (
                <Button 
                  key={item.name}
                  variant="ghost" 
                  className="flex items-center gap-3 justify-start px-3 py-2 text-left w-full rounded-lg text-gray-700 font-medium"
                >
                  <span className="bg-gray-200 text-gray-600 text-xs font-bold w-8 h-8 rounded flex items-center justify-center">
                    {item.abbr}
                  </span>
                  {item.name}
                </Button>
              ))}
            </div>
          </div>
        )}
        
        {/* Indiana Dropdown at Bottom - only show when not collapsed */}
        {!isCollapsed && (
          <div className="px-4 py-4 border-t bg-white mt-auto">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="outline" 
                  className="w-full justify-between text-gray-700 font-medium py-3 px-4 rounded-lg border-gray-300"
                >
                  Indiana
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-full">
                <DropdownMenuItem>Indiana</DropdownMenuItem>
                <DropdownMenuItem>Illinois</DropdownMenuItem>
                <DropdownMenuItem>Kentucky</DropdownMenuItem>
                <DropdownMenuItem>Ohio</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </aside>
    </>
  )
}

export { LeftNavigation } 
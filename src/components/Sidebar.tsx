import * as React from "react"
import { Bell ,Banknote ,HeartHandshake ,CalendarDays, Newspaper, Store, Briefcase, Users, Play, ChevronDown, ChevronLeft, X, Heart, MessageCircle, Globe, GitBranch, Building2 } from "lucide-react"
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
import  Avatar  from "./Assets/Topbar/Avatar.svg"

export const SIDEBAR_WIDTH = '15rem';
export const SIDEBAR_COLLAPSED_WIDTH = '4rem';
export const LEFT_NAV_WIDTH = '5rem';

type SidebarState = 'open' | 'collapsed' | 'closed';

interface AppSidebarProps {
  state: SidebarState;
  onStateChange: (state: SidebarState) => void;
  currentPage?: string;
  onPageChange?: (page: 'news-feed' | 'business' | 'marketplace' | 'jobs' | 'groups' | 'watch') => void;
}


const navItems: Array<{
  name: string;
  icon: React.ComponentType<any>;
  page: 'news-feed' | 'business' | 'marketplace' | 'jobs' | 'groups' ;
}> = [
  { name: 'Feed', icon: Newspaper, page: 'news-feed' },
  { name: 'Market', icon: Store, page: 'marketplace' },
   { name: 'Events', icon: CalendarDays, page: 'business' },
    { name: 'Services', icon: HeartHandshake, page: 'business' },
  { name: 'Businesses', icon: Building2, page: 'business' },
  { name: 'Jobs', icon: Briefcase, page: 'jobs' },
  { name: 'Fundraising', icon: Banknote, page: 'groups' },
 
]



const navBelowItems: Array<{
  name: string;
  icon: React.ComponentType<any>;
  page: 'news-feed' | 'business' | 'marketplace' | 'jobs' | 'groups' | 'watch';
}> = [
  { name: 'Notifications', icon: Bell, page: 'news-feed' },
   { name: 'Messages', icon: MessageCircle, page: 'news-feed' },
    { name: 'Requests', icon: Users, page: 'news-feed' },

 
]

const navProfileItems: Array<{
  name: string;
  page: 'profile' | 'settings' | 'help';
}> = [
  { name: 'Profile', page: 'profile' },
  { name: 'Settings', page: 'settings' },
  { name: 'Help', page: 'help' },
];

const exploreCounty = [
  { name: 'Visit Dubois County', abbr: 'UD' },
  { name: 'Heart of Jasper', abbr: 'FT' },
  { name: 'Mentors of Youth', abbr: 'UP' },
  { name: 'Jasper City Hall', abbr: 'UP' },
]

// Static Left Navigation Component
type LeftNavigationProps = Pick<AppSidebarProps, 'currentPage' | 'onPageChange'>;

function LeftNavigation({ currentPage, onPageChange }: LeftNavigationProps) {
 const [showProfileMenu, setShowProfileMenu] = React.useState(false);


  return (
    <div 
      className=" fixed top-0 left-0 z-40 flex flex-col  h-screen bg-white antialiased"
      style={{ width: LEFT_NAV_WIDTH }}
    >
      <div className=" p-3 flex justify-center border-b border-gray-200">
        <div className="w-10 h-10 bg-gradient-to-br rounded-xl flex items-center justify-center">
          <img src={Avatar} alt="Logo" />
        </div>
      </div>

      <nav className=" flex flex-col grow justify-between border-r border-gray-200">

{  showProfileMenu === true ? (
      //  <DropdownMenuContent align="start" side="right" className="w-56 antialiased shadow-xl">
      //         <DropdownMenuItem>
      //           <div className="flex items-center gap-3">
      //             <img
      //               src="https://randomuser.me/api/portraits/men/32.jpg"
      //               alt="Profile"
      //               className="w-8 h-8 rounded-full object-cover"
      //             />
      //             <div>
      //               <div className="font-semibold text-gray-900 antialiased">Kranthi</div>
      //               <div className="text-sm text-gray-600 antialiased">View profile</div>
      //             </div>
      //           </div>
      //         </DropdownMenuItem>
      //         <DropdownMenuSeparator />
      //         <DropdownMenuItem className="text-gray-800 antialiased">Settings</DropdownMenuItem>
      //         <DropdownMenuItem className="text-gray-800 antialiased">Help & Support</DropdownMenuItem>
      //         <DropdownMenuSeparator />
      //         <DropdownMenuItem className="text-red-600 antialiased">Sign out</DropdownMenuItem>
      //       </DropdownMenuContent>
  
   <div className="flex flex-col items-center gap-1 h-sm:gap-4  px-2 pt-2">
        {navProfileItems.map((item) => (
          <Button
            key={item.name}
            variant="ghost"
            // onClick={() => onPageChange?.(item.page)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 w-full text-[11px] font-semibold tracking-tight transition-smooth antialiased",
              currentPage === item.page
                ? "bg-blue-50 text-blue-700 shadow-md border border-blue-100"
                : "text-gray-700 hover:bg-gray-100 hover:text-gray-900 hover:shadow-sm"
            )}
          >
            
            <span className="leading-tight text-center">{item.name}</span>
          </Button>
        ))}
     </div>

  
  
    ) : 

     

  (
  <>
     
        <div className="flex flex-col items-center gap-1 h-sm:gap-4  px-2 pt-2">
        {navItems.map((item) => (
          <Button
            key={item.name}
            variant="ghost"
            onClick={() => onPageChange?.(item.page)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 w-full text-[11px] font-semibold tracking-tight transition-smooth antialiased",
              currentPage === item.page
                ? "bg-blue-50 text-blue-700 shadow-md border border-blue-100"
                : "text-gray-700 hover:bg-gray-100 hover:text-gray-900 hover:shadow-sm"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span className="leading-tight text-center">{item.name}</span>
          </Button>
        ))}
     </div>
     

      
  

<div className="flex flex-col items-center  gap-1 h-sm:gap-4    px-2 pt-2">
        {navBelowItems.map((item) => (
          <Button
            key={item.name}
            variant="ghost"
            // onClick={() => onPageChange?.(item.page)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 w-full text-[11px] font-semibold tracking-tight transition-smooth antialiased ",
              currentPage === item.page
                ? "text-gray-700 hover:bg-gray-100 hover:text-gray-900 hover:shadow-sm"
                : "text-gray-700 hover:bg-gray-100 hover:text-gray-900 hover:shadow-sm"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span className="leading-tight text-center">{item.name}</span>
          </Button>
        ))}
</div>


     </>  

      )
 }
  </nav>

         {/* <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center justify-center p-0 w-10 h-10 rounded-full hover:ring-2 hover:ring-blue-500 hover:ring-offset-2 hover:shadow-lg transition-all">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover"
              />
              </Button>
            </DropdownMenuTrigger> 
            
            
            
            
              <DropdownMenuTrigger asChild>
  <Button
    variant="ghost"
    className="hover:ring-2 hover:ring-blue-500 hover:ring-offset-2 hover:shadow-lg transition-all p-0 w-10 h-10 rounded-full overflow-hidden"
  >
    <img
      src="https://randomuser.me/api/portraits/men/32.jpg"
      alt="Profile"
      className="w-full h-full object-cover rounded-full"
    />
  </Button>
</DropdownMenuTrigger>
            
            */}
        
        {/* Profile Menu */}
        <div className="my-4 px-2">
          <DropdownMenu>
          {/* <DropdownMenuTrigger asChild> */}
              <Button   onClick={() => setShowProfileMenu((prev) => !prev)} variant="ghost" className="flex items-center justify-center  rounded-full hover:ring-2 hover:ring-blue-500 hover:ring-offset-2 hover:shadow-lg transition-all">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="Profile"
                className=" rounded-full object-cover"
              />
              </Button>
            {/* </DropdownMenuTrigger>  */}
            {/* <DropdownMenuContent align="start" side="right" className="w-56 antialiased shadow-xl">
              <DropdownMenuItem>
                <div className="flex items-center gap-3">
                  <img
                    src="https://randomuser.me/api/portraits/men/32.jpg"
                    alt="Profile"
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-gray-900 antialiased">Kranthi</div>
                    <div className="text-sm text-gray-600 antialiased">View profile</div>
                  </div>
                </div>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-gray-800 antialiased">Settings</DropdownMenuItem>
              <DropdownMenuItem className="text-gray-800 antialiased">Help & Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600 antialiased">Sign out</DropdownMenuItem>
            </DropdownMenuContent> */}
          </DropdownMenu>
        </div>
      </div>
    
  );
}

export function AppSidebar({ state, onStateChange, currentPage, onPageChange }: AppSidebarProps) {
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
    return <LeftNavigation currentPage={currentPage} onPageChange={onPageChange} />;
  }

  const isCollapsed = state === 'collapsed';

  return (
    <>
      <LeftNavigation currentPage={currentPage} onPageChange={onPageChange} />
      <aside
        className={cn(
          "hidden md:flex flex-col min-h-screen fixed top-0 z-30 transition-all duration-300 antialiased",
          isCollapsed ? "w-16 bg-transparent" : "w-80 bg-gray-50/80 backdrop-blur-sm"
        )}
        style={{ 
          height: '100vh', 
          width: isCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH,
          left: LEFT_NAV_WIDTH
        }}
      >
        {/* Header Section */}
        <div className={cn(
          isCollapsed 
            ? "p-3 bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/90 flex justify-center" 
            : "px-6 py-3 bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/90 border-b border-gray-200"
        )}>
          <div className={cn(
            "flex items-center",
            isCollapsed ? "justify-center" : "justify-between"
          )}>
            {!isCollapsed && (
              <div className="flex items-center gap-3">
                
                
                {/* County Info */}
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
            )}
            
            {/* Toggle/Close Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={handleMinimizeClick}
              onDoubleClick={handleDoubleClick}
              className={cn(
                "text-gray-600 hover:text-gray-800 rounded-lg transition-smooth antialiased",
                isCollapsed ? "h-10 w-10 bg-white " : "h-7 w-7 hover:bg-gray-100 "
              )}
              title={state === 'open' ? 'Minimize sidebar (double-click to close)' : 'Expand sidebar (double-click to close)'}
            >
              <img 
                src="https://img.icons8.com/?size=100&id=7AV1RfsFfo4a&format=png&color=000000"
                alt="Toggle"
                className={cn(
                  "transition-transform duration-200",
                  isCollapsed ? "h-5 w-5" : "h-6 w-6",
                  state === 'collapsed' && "rotate-180"
                )}
              />
            </Button>
          </div>
        </div>
        {/* Primary navigation now lives in LeftNavigation */}
        {/* Explore County Section - only show when not collapsed */}
        {/* {!isCollapsed && (
          <div className="px-3 py-4 flex-1">
            <h3 className="text-sm font-semibold text-gray-700 mb-4 px-3 uppercase tracking-wide antialiased">Explore County</h3>
            <div className="space-y-1">
              {exploreCounty.map((item) => (
                <Button 
                  key={item.name}
                  variant="ghost" 
                  className="flex items-center gap-3 justify-start px-3 py-3 text-left w-full rounded-xl text-gray-800 font-medium hover:bg-gray-100 hover:text-gray-900 hover:shadow-sm transition-smooth antialiased"
                >
                  <span className="bg-gradient-to-br from-gray-100 to-gray-200 text-gray-700 text-xs font-bold w-8 h-8 rounded-lg flex items-center justify-center shadow-sm antialiased">
                    {item.abbr}
                  </span>
                  {item.name}
                </Button>
              ))}
            </div>
          </div>
        )} */}
        
        {/* Indiana Dropdown at Bottom - only show when not collapsed */}
        {/* {!isCollapsed && (
          <div className="px-3 py-4 mt-auto">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="outline" 
                  className="w-full justify-between text-gray-800 font-semibold py-3 px-4 rounded-xl border-gray-300 hover:bg-gray-50 hover:text-gray-900 transition-smooth antialiased"
                >
                  Indiana
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-full antialiased">
                <DropdownMenuItem className="text-gray-800 antialiased">Indiana</DropdownMenuItem>
                <DropdownMenuItem className="text-gray-800 antialiased">Illinois</DropdownMenuItem>
                <DropdownMenuItem className="text-gray-800 antialiased">Kentucky</DropdownMenuItem>
                <DropdownMenuItem className="text-gray-800 antialiased">Ohio</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )} */}
      </aside>
    </>
  )
}

export { LeftNavigation } 
import * as React from "react"
import { Home, Newspaper, ShoppingBag, Briefcase, Users, PlaySquare, ChevronDown, MapPin, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export const SIDEBAR_WIDTH = '18rem';
export const SIDEBAR_MINI_WIDTH = '4rem';

const navItems = [
  { name: 'Dubois County', icon: Home, active: true },
  { name: 'News Feed', icon: Newspaper },
  { name: 'Marketplace', icon: ShoppingBag },
  { name: 'Jobs', icon: Briefcase },
  { name: 'Groups', icon: Users },
  { name: 'Watch', icon: PlaySquare },
]

const exploreCounty = [
  { name: 'Visit Dubois County', abbr: 'UD' },
  { name: 'Heart of Jasper', abbr: 'FT' },
  { name: 'Mentors of Youth', abbr: 'UP' },
  { name: 'Jasper City Hall', abbr: 'UP' },
]

export function AppSidebar({ open, setOpen }: { open: boolean, setOpen: (open: boolean) => void }) {
  return (
    <aside
      className={cn(
        "hidden md:flex flex-col min-h-screen border-r bg-muted/40 fixed top-0 left-0 z-30 transition-all duration-300 ease-in-out",
        open ? "w-72" : "w-16"
      )}
      style={{ height: '100vh', width: open ? SIDEBAR_WIDTH : SIDEBAR_MINI_WIDTH }}
    >
      {/* Logo/Brand and toggle button */}
      <div className={cn(
        open
          ? "flex flex-row items-center justify-between px-6 py-8 mb-2"
          : "flex flex-col items-center px-2 py-4 mb-2 gap-4 justify-center"
      )}>
        <div className={cn(
          open ? "flex flex-row items-center gap-3" : "flex flex-col items-center w-full"
        )}>
          <div className={cn("rounded-lg bg-primary flex items-center justify-center", "w-10 h-10")}> 
            <MapPin className="w-6 h-6 text-primary-foreground" />
          </div>
          {open && (
            <div className="flex flex-col">
              <span className="text-lg font-bold text-foreground leading-tight">Dubois County</span>
              <span className="text-xs text-muted-foreground leading-tight">Community Hub</span>
            </div>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className={cn("rounded-lg hover:bg-accent transition-colors", !open && "mt-2")}
          aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
          onClick={() => setOpen(!open)}
        >
          {open ? <ChevronLeft className="w-6 h-6 text-gray-500" /> : <ChevronRight className="w-6 h-6 text-gray-500" />}
        </Button>
      </div>
      {/* Main nav */}
      <nav className={cn("flex flex-col gap-1 mb-2", open ? "px-2" : "items-center")}> 
        {navItems.map((item) => (
          <Button
            key={item.name}
            variant={item.active ? 'secondary' : 'ghost'}
            className={cn(
              "flex items-center gap-3 rounded-xl transition-all duration-200",
              open ? "justify-start px-4 py-3 text-base font-semibold w-full" : "justify-center p-3 w-12 h-12"
            )}
          >
            <item.icon className="h-5 w-5" />
            {open && item.name}
          </Button>
        ))}
        {/* See More */}
        <Button variant="ghost" className={cn("flex items-center gap-3 rounded-xl transition-all duration-200", open ? "justify-start px-4 py-3 text-base font-semibold w-full" : "justify-center p-3 w-12 h-12")}> 
          <ChevronDown className="h-5 w-5" />
          {open && "See More"}
        </Button>
      </nav>
      {/* Divider */}
      <div className={cn("border-t border-border my-2", open ? "mx-2" : "mx-auto w-10")} />
      {/* Explore County */}
      <div className={cn("flex flex-col gap-2 mt-2", open ? "px-2" : "items-center")}> 
        {open && <div className="text-xs font-semibold text-muted-foreground mb-1">Explore County</div>}
        <div className="flex flex-col gap-1">
          {exploreCounty.map((item) => (
            <Button key={item.name} variant="ghost" className={cn("flex items-center gap-3 rounded-lg transition-all duration-200", open ? "justify-start px-4 py-2 text-sm w-full" : "justify-center p-3 w-12 h-12")}> 
              <span className={cn("rounded bg-gray-200 text-xs font-bold flex items-center justify-center text-gray-600", open ? "w-7 h-7 mr-2" : "w-6 h-6")}>{item.abbr}</span>
              {open && item.name}
            </Button>
          ))}
        </div>
      </div>
    </aside>
  )
} 
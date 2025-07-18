import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Home, Users, MessageCircle, Bell, Wrench } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-6 gap-4">
        {/* Search */}
        <div className="flex-1 max-w-xs">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <Home className="h-4 w-4 opacity-0" /> {/* for alignment */}
            </span>
            <Input
              type="text"
              placeholder="Search"
              className="pl-10 rounded-full bg-muted/60 border border-border focus:ring-2 focus:ring-primary text-sm"
            />
          </div>
        </div>
        {/* Center Nav */}
        <nav className="flex-1 flex justify-center gap-4">
          <Button variant="ghost" className="flex items-center gap-2 text-sm font-normal text-muted-foreground">
            <Home className="h-5 w-5 text-primary" /> Homepage
          </Button>
          <Button variant="ghost" className="flex items-center gap-2 text-sm font-normal text-muted-foreground">
            <Users className="h-5 w-5 text-primary" /> Connections
          </Button>
          <Button variant="ghost" className="flex items-center gap-2 text-sm font-normal text-muted-foreground">
            <MessageCircle className="h-5 w-5 text-primary" /> Messages
          </Button>
          <Button variant="ghost" className="flex items-center gap-2 text-sm font-normal text-muted-foreground relative">
            <Bell className="h-5 w-5 text-primary" /> Notifications
            <span className="absolute -top-1 -right-2">
              <Badge className="bg-destructive text-destructive-foreground rounded-full px-1.5 py-0.5 text-xs">2</Badge>
            </span>
          </Button>
          <Button variant="ghost" className="flex items-center gap-2 text-sm font-normal text-muted-foreground">
            <Wrench className="h-5 w-5 text-primary" /> Tools
          </Button>
        </nav>
        {/* User */}
        <div className="flex-1 flex justify-end">
          <Button variant="outline" className="rounded-full flex items-center gap-2 px-3 py-1.5 text-sm font-normal text-muted-foreground">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="User avatar"
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="font-normal text-muted-foreground"> Kranthi </span>
          </Button>
        </div>
      </div>
    </header>
  )
} 
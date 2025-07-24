import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Settings, LogIn, UserPlus, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ProfileMenuProps {
  open: boolean
}

export function ProfileMenu({ open }: ProfileMenuProps) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <>
      {/* Backdrop */}
      {showMenu && (
        <div 
          className="fixed inset-0 bg-black/50 z-40" 
          onClick={() => setShowMenu(false)}
        />
      )}
      
      {/* Slide-up Menu */}
      {showMenu && (
        <Card className={cn(
          "fixed bottom-20 z-50 w-64 p-4 transform transition-all duration-300 ease-out",
          open ? "left-6" : "left-20"
        )}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm">Account</h3>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-6 w-6"
              onClick={() => setShowMenu(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="space-y-2">
            <Button 
              variant="ghost" 
              className="w-full justify-start text-sm font-normal"
            >
              <LogIn className="h-4 w-4 mr-2" />
              Login
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start text-sm font-normal"
            >
              <UserPlus className="h-4 w-4 mr-2" />
              Register
            </Button>
            
            <Separator className="my-2" />
            
            <Button 
              variant="ghost" 
              className="w-full justify-start text-sm font-normal"
            >
              <Settings className="h-4 w-4 mr-2" />
              Profile Settings
            </Button>
          </div>
        </Card>
      )}

      {/* Profile Component */}
      <div className={cn(
        "flex items-center gap-2 p-2 rounded-lg hover:bg-accent/50 cursor-pointer transition-colors",
        open ? "mx-2" : "justify-center mx-1"
      )}
      onClick={() => setShowMenu(!showMenu)}
      >
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="Kranthi"
          className="w-8 h-8 rounded-full object-cover"
        />
        {open && (
          <>
            <span className="text-sm font-medium flex-1">Kranthi</span>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </>
        )}
      </div>
    </>
  )
} 
import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { Header } from './components/Header'
import { AppSidebar, SIDEBAR_WIDTH, SIDEBAR_COLLAPSED_WIDTH, LEFT_NAV_WIDTH } from './components/Sidebar'
import { AddPost } from './components/AddPost'
import { Post } from './components/Post'
import { Button } from './components/ui/button'
import { Menu } from 'lucide-react'

type SidebarState = 'open' | 'collapsed' | 'closed';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MainLayout />
  </React.StrictMode>
)

function MainLayout() {
  const [sidebarState, setSidebarState] = React.useState<SidebarState>('open');
  
  const getSidebarWidth = () => {
    switch (sidebarState) {
      case 'open':
        return `calc(${LEFT_NAV_WIDTH} + ${SIDEBAR_WIDTH})`;
      case 'collapsed':
        return `calc(${LEFT_NAV_WIDTH} + ${SIDEBAR_COLLAPSED_WIDTH})`;
      case 'closed':
        return LEFT_NAV_WIDTH;
    }
  };

  return (
    <div className="min-h-screen bg-background antialiased">
      <AppSidebar state={sidebarState} onStateChange={setSidebarState} />
      
      {/* Reopen sidebar button when closed */}
      {sidebarState === 'closed' && (
        <Button
          variant="outline"
          size="icon"
          onClick={() => setSidebarState('open')}
          className="fixed top-4 z-50 h-10 w-10 bg-white shadow-md hover:shadow-lg transition-shadow"
          style={{ left: `calc(${LEFT_NAV_WIDTH} + 1rem)` }}
          title="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </Button>
      )}
      
      <div
        className="flex flex-col min-h-screen transition-all duration-300"
        style={{ marginLeft: getSidebarWidth() }}
      >
        <Header />
        <main className="flex-1 px-4 py-8">
          <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
            {/* Feed column */}
            <div className="flex flex-col gap-8 max-w-2xl w-full ml-12">
              <AddPost />
              <Post />
            </div>
            {/* Featured column */}
            <aside className="hidden lg:block">
              <div className="bg-card border border-border rounded-xl shadow p-4 min-h-[300px]">
                <h2 className="font-semibold mb-4">Featured</h2>
                {/* Placeholder for featured content */}
                <div className="flex flex-col gap-4">
                  <div className="bg-muted rounded-lg h-32" />
                  <div className="bg-muted rounded-lg h-32" />
                  <div className="bg-muted rounded-lg h-32" />
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  )
}

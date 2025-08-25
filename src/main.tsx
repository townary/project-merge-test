import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { Header } from './components/Header'
import { AppSidebar, SIDEBAR_WIDTH, SIDEBAR_COLLAPSED_WIDTH, LEFT_NAV_WIDTH } from './components/Sidebar'
import { AddPost } from './components/AddPost'
import { Posts } from './components/Posts'
import { FeaturedContent } from './components/FeaturedContent'
import { MessagingWidget } from './components/MessagingWidget'
import { Business } from './components/Business'
import { BusinessDetail } from './components/BusinessDetail'
import { Button } from './components/ui/button'
import { Menu } from 'lucide-react'
import EventsPage from './components/EventsPage'

type SidebarState = 'open' | 'collapsed' | 'closed';
type CurrentPage = 'news-feed' | 'business' | 'business-detail' | 'events';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MainLayout />
  </React.StrictMode>
)

function MainLayout() {
  const [sidebarState, setSidebarState] = React.useState<SidebarState>('open');
  const [currentPage, setCurrentPage] = React.useState<CurrentPage>('news-feed');
  const [selectedBusinessId, setSelectedBusinessId] = React.useState<string | null>(null);
  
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

  // Dynamic content margins based on sidebar state
  const getContentMargin = () => {
    switch (sidebarState) {
      case 'open':
        return 'ml-12'; // 3rem when sidebar is fully open
      case 'collapsed':
        return 'ml-6';  // 1.5rem when sidebar is collapsed
      case 'closed':
        return 'ml-4';  // 1rem when sidebar is closed
    }
  };

  // Dynamic gap between columns based on sidebar state
  const getColumnGap = () => {
    switch (sidebarState) {
      case 'open':
        return 'gap-8';  // 2rem gap when sidebar is open
      case 'collapsed':
        return 'gap-6';  // 1.5rem gap when sidebar is collapsed
      case 'closed':
        return 'gap-4';  // 1rem gap when sidebar is closed
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 antialiased">
      <AppSidebar 
        state={sidebarState} 
        onStateChange={setSidebarState}
        currentPage={currentPage}
        onPageChange={(page) => setCurrentPage(page as CurrentPage)}
      />
      
      {/* Reopen sidebar button when closed */}
      {sidebarState === 'closed' && (
        <Button
          variant="outline"
          size="icon"
          onClick={() => setSidebarState('open')}
          className="fixed top-4 z-50 h-10 w-10 bg-white shadow-md hover:shadow-lg transition-shadow rounded-xl antialiased"
          style={{ left: `calc(${LEFT_NAV_WIDTH} + 1rem)` }}
          title="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </Button>
      )}
      
      <div
        className="flex flex-col min-h-screen transition-all duration-300 antialiased"
        style={{ marginLeft: getSidebarWidth() }}
      >
        <Header sidebarState={sidebarState} />
        <main className="flex-1 px-4 py-8">
          {currentPage === 'business-detail' ? (
            <div className="w-full">
              <BusinessDetail 
                businessId={selectedBusinessId || undefined}
                onBack={() => setCurrentPage('business')}
              />
            </div>
          ) : currentPage === 'business' ? (
            // Business page - full width layout
            <div className="w-full">
              <Business onBusinessClick={(businessId) => {
                setSelectedBusinessId(businessId);
                setCurrentPage('business-detail');
              }} />
            </div>
          ) : (
            // News feed - constrained layout
            <div className={`max-w-7xl mx-auto flex ${getColumnGap()}`}>
              <div className={`flex flex-col gap-6 max-w-2xl w-full transition-all duration-300 ${getContentMargin()}`}>
                {currentPage === 'news-feed' && (
                  <>
                    <AddPost />
                    <Posts />
                  </>
                )}

                {
                  currentPage === "events" && (
                    <EventsPage />
                  )
                  
                }
                {currentPage === 'business' && (
                  <Business onBusinessClick={(businessId) => {
                    setSelectedBusinessId(businessId);
                    setCurrentPage('business-detail');
                  }} />
                )}
              </div>
            )}
            {/* Featured column - sticky positioned */}
            {currentPage === 'news-feed' && (
              <aside className="hidden lg:block w-96 flex-shrink-0">
                <div className="sticky top-20">
                  <FeaturedContent />
                </div>
              </aside>
            )}

          </div>

        </main>
      </div>
      <MessagingWidget currentPage={currentPage} />
    </div>
  )
}

import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { Header } from './components/Header'
import { AppSidebar, SIDEBAR_WIDTH, SIDEBAR_MINI_WIDTH } from './components/Sidebar'
import { AddPost } from './components/AddPost'
import { Post } from './components/Post'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MainLayout />
  </React.StrictMode>
)

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = React.useState(true)
  const sidebarWidth = sidebarOpen ? SIDEBAR_WIDTH : SIDEBAR_MINI_WIDTH
  return (
    <div className="min-h-screen bg-background antialiased">
      <AppSidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      <div
        className="flex flex-col min-h-screen transition-all duration-300"
        style={{ marginLeft: sidebarWidth }}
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

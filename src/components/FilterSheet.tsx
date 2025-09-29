"use client"

import { useState } from 'react'
import { Filter,ListFilter , X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from '@/components/ui/sheet'

interface FilterState {
  // Content Type Filter
  allPosts: boolean
  videos: boolean
  images: boolean
  userPosts: boolean
  businessPosts: boolean
  
  // Date Filter
  latest: boolean
  lastWeek: boolean
  lastMonth: boolean
  last6Months: boolean
  
  // Post Source Filter
  friendsOnly: boolean
  pagesYouFollow: boolean
  nearbyPosts: boolean
  trendingNow: boolean
}

export function FilterSheet() {
  const [filters, setFilters] = useState<FilterState>({
    // Content Type Filter - All Posts is default
    allPosts: true,
    videos: false,
    images: false,
    userPosts: false,
    businessPosts: false,
    
    // Date Filter - Latest is default
    latest: true,
    lastWeek: false,
    lastMonth: false,
    last6Months: false,
    
    // Post Source Filter - all optional
    friendsOnly: false,
    pagesYouFollow: false,
    nearbyPosts: false,
    trendingNow: false,
  })

  const [open, setOpen] = useState(false)
  const [pendingFilters, setPendingFilters] = useState<FilterState>(filters)

  const handleContentTypeChange = (filter: keyof FilterState, checked: boolean) => {
    if (filter === 'allPosts' && checked) {
      // If "All Posts" is selected, uncheck others
      setPendingFilters(prev => ({
        ...prev,
        allPosts: true,
        videos: false,
        images: false,
        userPosts: false,
        businessPosts: false,
      }))
    } else if (filter !== 'allPosts' && checked) {
      // If any other option is selected, uncheck "All Posts"
      setPendingFilters(prev => ({
        ...prev,
        allPosts: false,
        [filter]: true,
      }))
    } else {
      setPendingFilters(prev => ({
        ...prev,
        [filter]: checked,
      }))
    }
  }

  const handleDateFilterChange = (filter: keyof FilterState, checked: boolean) => {
    if (filter === 'latest' && checked) {
      // If "Latest" is selected, uncheck others
      setPendingFilters(prev => ({
        ...prev,
        latest: true,
        lastWeek: false,
        lastMonth: false,
        last6Months: false,
      }))
    } else if (filter !== 'latest' && checked) {
      // If any other option is selected, uncheck "Latest"
      setPendingFilters(prev => ({
        ...prev,
        latest: false,
        [filter]: true,
      }))
    } else {
      setPendingFilters(prev => ({
        ...prev,
        [filter]: checked,
      }))
    }
  }

  const handlePostSourceChange = (filter: keyof FilterState, checked: boolean) => {
    setPendingFilters(prev => ({
      ...prev,
      [filter]: checked,
    }))
  }

  const clearFilters = () => {
    const defaultFilters = {
      allPosts: true,
      videos: false,
      images: false,
      userPosts: false,
      businessPosts: false,
      latest: true,
      lastWeek: false,
      lastMonth: false,
      last6Months: false,
      friendsOnly: false,
      pagesYouFollow: false,
      nearbyPosts: false,
      trendingNow: false,
    }
    setPendingFilters(defaultFilters)
  }

  const applyFilters = () => {
    // Apply the pending filters
    setFilters(pendingFilters)
    console.log('Applying filters:', pendingFilters)
    setOpen(false)
  }

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen)
    if (newOpen) {
      // Reset pending filters to current filters when opening
      setPendingFilters(filters)
    }
  }

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon" 
          className="ml-2 mr-2 text-white rounded-sm bg-[#1A73E9] hover:text-gray-800 hover:bg-gray-100 hover:shadow-sm  transition-smooth antialiased"
        >
          <ListFilter className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[400px] sm:w-[450px] overflow-y-auto">
        <SheetHeader className="pb-6">
          <SheetTitle className="text-xl font-semibold text-gray-900 antialiased">
            Filters
          </SheetTitle>
        </SheetHeader>
        
        <div className="space-y-8">
          {/* Content Type Filter */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <h3 className="text-sm font-semibold text-gray-900 antialiased">
                Content Type
              </h3>
              <span className="text-xs text-gray-500">(Select one)</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="allPosts"
                  checked={pendingFilters.allPosts}
                  onCheckedChange={(checked) => handleContentTypeChange('allPosts', checked as boolean)}
                />
                <Label htmlFor="allPosts" className="text-sm text-gray-700 antialiased cursor-pointer">
                  All Posts (default)
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="videos"
                  checked={pendingFilters.videos}
                  onCheckedChange={(checked) => handleContentTypeChange('videos', checked as boolean)}
                />
                <Label htmlFor="videos" className="text-sm text-gray-700 antialiased cursor-pointer">
                  Videos
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="images"
                  checked={pendingFilters.images}
                  onCheckedChange={(checked) => handleContentTypeChange('images', checked as boolean)}
                />
                <Label htmlFor="images" className="text-sm text-gray-700 antialiased cursor-pointer">
                  Images
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="userPosts"
                  checked={pendingFilters.userPosts}
                  onCheckedChange={(checked) => handleContentTypeChange('userPosts', checked as boolean)}
                />
                <Label htmlFor="userPosts" className="text-sm text-gray-700 antialiased cursor-pointer">
                  User Posts
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="businessPosts"
                  checked={pendingFilters.businessPosts}
                  onCheckedChange={(checked) => handleContentTypeChange('businessPosts', checked as boolean)}
                />
                <Label htmlFor="businessPosts" className="text-sm text-gray-700 antialiased cursor-pointer">
                  Business Posts
                </Label>
              </div>
            </div>
          </div>
          
          <Separator />
          
          {/* Date Filter */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <h3 className="text-sm font-semibold text-gray-900 antialiased">
                Date Range
              </h3>
              <span className="text-xs text-gray-500">(Select one)</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="latest"
                  checked={pendingFilters.latest}
                  onCheckedChange={(checked) => handleDateFilterChange('latest', checked as boolean)}
                />
                <Label htmlFor="latest" className="text-sm text-gray-700 antialiased cursor-pointer">
                  Latest (default)
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="lastWeek"
                  checked={pendingFilters.lastWeek}
                  onCheckedChange={(checked) => handleDateFilterChange('lastWeek', checked as boolean)}
                />
                <Label htmlFor="lastWeek" className="text-sm text-gray-700 antialiased cursor-pointer">
                  Last Week
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="lastMonth"
                  checked={pendingFilters.lastMonth}
                  onCheckedChange={(checked) => handleDateFilterChange('lastMonth', checked as boolean)}
                />
                <Label htmlFor="lastMonth" className="text-sm text-gray-700 antialiased cursor-pointer">
                  Last Month
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="last6Months"
                  checked={pendingFilters.last6Months}
                  onCheckedChange={(checked) => handleDateFilterChange('last6Months', checked as boolean)}
                />
                <Label htmlFor="last6Months" className="text-sm text-gray-700 antialiased cursor-pointer">
                  Last 6 Months
                </Label>
              </div>
            </div>
          </div>
          
          <Separator />
          
          {/* Post Source Filter */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <h3 className="text-sm font-semibold text-gray-900 antialiased">
                Post Source
              </h3>
              <span className="text-xs text-gray-500">(Optional - Select multiple)</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="friendsOnly"
                  checked={pendingFilters.friendsOnly}
                  onCheckedChange={(checked) => handlePostSourceChange('friendsOnly', checked as boolean)}
                />
                <Label htmlFor="friendsOnly" className="text-sm text-gray-700 antialiased cursor-pointer">
                  Friends Only
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="pagesYouFollow"
                  checked={pendingFilters.pagesYouFollow}
                  onCheckedChange={(checked) => handlePostSourceChange('pagesYouFollow', checked as boolean)}
                />
                <Label htmlFor="pagesYouFollow" className="text-sm text-gray-700 antialiased cursor-pointer">
                  Pages You Follow
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="nearbyPosts"
                  checked={pendingFilters.nearbyPosts}
                  onCheckedChange={(checked) => handlePostSourceChange('nearbyPosts', checked as boolean)}
                />
                <Label htmlFor="nearbyPosts" className="text-sm text-gray-700 antialiased cursor-pointer">
                  Nearby Posts
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="trendingNow"
                  checked={pendingFilters.trendingNow}
                  onCheckedChange={(checked) => handlePostSourceChange('trendingNow', checked as boolean)}
                />
                <Label htmlFor="trendingNow" className="text-sm text-gray-700 antialiased cursor-pointer">
                  Trending Now
                </Label>
              </div>
            </div>
          </div>
        </div>
        
        <SheetFooter className="mt-8 pt-6 border-t">
          <div className="flex justify-between items-center w-full">
            <Button
              variant="ghost"
              onClick={clearFilters}
              className="text-gray-600 hover:text-gray-800"
            >
              Clear All
            </Button>
            <Button
              onClick={applyFilters}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Apply Filters
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
} 
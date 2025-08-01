"use client"

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from '@/components/ui/dropdown-menu'
import { Filter } from 'lucide-react'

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

export function FilterDropdown() {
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

  const handleContentTypeChange = (filter: keyof FilterState, checked: boolean) => {
    if (filter === 'allPosts' && checked) {
      // If "All Posts" is selected, uncheck others
      setFilters(prev => ({
        ...prev,
        allPosts: true,
        videos: false,
        images: false,
        userPosts: false,
        businessPosts: false,
      }))
    } else if (filter !== 'allPosts' && checked) {
      // If any other option is selected, uncheck "All Posts"
      setFilters(prev => ({
        ...prev,
        allPosts: false,
        [filter]: true,
      }))
    } else {
      setFilters(prev => ({
        ...prev,
        [filter]: checked,
      }))
    }
  }

  const handleDateFilterChange = (filter: keyof FilterState, checked: boolean) => {
    if (filter === 'latest' && checked) {
      // If "Latest" is selected, uncheck others
      setFilters(prev => ({
        ...prev,
        latest: true,
        lastWeek: false,
        lastMonth: false,
        last6Months: false,
      }))
    } else if (filter !== 'latest' && checked) {
      // If any other option is selected, uncheck "Latest"
      setFilters(prev => ({
        ...prev,
        latest: false,
        [filter]: true,
      }))
    } else {
      setFilters(prev => ({
        ...prev,
        [filter]: checked,
      }))
    }
  }

  const handlePostSourceChange = (filter: keyof FilterState, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      [filter]: checked,
    }))
  }

  const clearFilters = () => {
    setFilters({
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
    })
  }

  const applyFilters = () => {
    // Here you would apply the filters to your feed
    console.log('Applying filters:', filters)
    setOpen(false)
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon" 
          className="ml-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 hover:shadow-sm rounded-xl transition-smooth antialiased"
        >
          <Filter className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 max-h-[70vh] overflow-y-auto">
        <DropdownMenuLabel className="text-gray-900 antialiased font-semibold">
          Filters
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {/* Content Type Filter */}
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-xs text-gray-600 font-normal antialiased">
            2. Content Type Filter:
          </DropdownMenuLabel>
          <DropdownMenuRadioGroup 
            value={
              filters.allPosts ? 'allPosts' :
              filters.videos ? 'videos' :
              filters.images ? 'images' :
              filters.userPosts ? 'userPosts' :
              filters.businessPosts ? 'businessPosts' : 'allPosts'
            }
            onValueChange={(value) => {
              handleContentTypeChange(value as keyof FilterState, true)
            }}
          >
            <DropdownMenuRadioItem value="allPosts" className="text-gray-800 antialiased">
              All Posts (default)
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="videos" className="text-gray-800 antialiased">
              Videos
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="images" className="text-gray-800 antialiased">
              Images
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="userPosts" className="text-gray-800 antialiased">
              User Posts
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="businessPosts" className="text-gray-800 antialiased">
              Business Posts
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
        
        <DropdownMenuSeparator />
        
        {/* Date Filter */}
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-xs text-gray-600 font-normal antialiased">
            3. Date Filter:
          </DropdownMenuLabel>
          <DropdownMenuRadioGroup 
            value={
              filters.latest ? 'latest' :
              filters.lastWeek ? 'lastWeek' :
              filters.lastMonth ? 'lastMonth' :
              filters.last6Months ? 'last6Months' : 'latest'
            }
            onValueChange={(value) => {
              handleDateFilterChange(value as keyof FilterState, true)
            }}
          >
            <DropdownMenuRadioItem value="latest" className="text-gray-800 antialiased">
              Latest (default)
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="lastWeek" className="text-gray-800 antialiased">
              Last Week
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="lastMonth" className="text-gray-800 antialiased">
              Last Month
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="last6Months" className="text-gray-800 antialiased">
              Last 6 Months
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
        
        <DropdownMenuSeparator />
        
        {/* Post Source Filter */}
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-xs text-gray-600 font-normal antialiased">
            4. Post Source Filter (optional):
          </DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            checked={filters.friendsOnly}
            onCheckedChange={(checked) => handlePostSourceChange('friendsOnly', checked)}
            className="text-gray-800 antialiased"
          >
            Friends Only
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem
            checked={filters.pagesYouFollow}
            onCheckedChange={(checked) => handlePostSourceChange('pagesYouFollow', checked)}
            className="text-gray-800 antialiased"
          >
            Pages You Follow
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem
            checked={filters.nearbyPosts}
            onCheckedChange={(checked) => handlePostSourceChange('nearbyPosts', checked)}
            className="text-gray-800 antialiased"
          >
            Nearby Posts (based on user location)
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem
            checked={filters.trendingNow}
            onCheckedChange={(checked) => handlePostSourceChange('trendingNow', checked)}
            className="text-gray-800 antialiased"
          >
            Trending Now
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
        
        <DropdownMenuSeparator />
        
        {/* Action Buttons */}
        <div className="flex justify-between items-center px-2 py-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-gray-600 hover:text-gray-800 text-xs"
          >
            Clear
          </Button>
          <Button
            size="sm"
            onClick={applyFilters}
            className="bg-gray-800 text-white hover:bg-gray-700 text-xs"
          >
            Apply
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
} 
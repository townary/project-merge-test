import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, MapPin, Calendar, Users, ExternalLink, Star } from 'lucide-react'

// Non-political featured content; no component structure (just plain objects)
const featuredContent = [
  {
    id: 1,
    type: 'trending',
    title: 'Downtown Summer Festival',
    description: 'Live music, local food trucks, and craft stalls all weekend long.',
    thumbnail: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?w=300&h=200&fit=crop',
    engagement: '2.7K interested',
    badge: 'Hot',
    badgeColor: 'bg-red-500'
  },
  {
    id: 2,
    type: 'business',
    title: 'Sunny Days Bookstore',
    description: 'New arrival: Summer Reading List. Cozy reading nooks for all ages.',
    thumbnail: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300&h=200&fit=crop',
    engagement: '4.9★ (310 reviews)',
    badge: 'Featured',
    badgeColor: 'bg-blue-500'
  },
  {
    id: 3,
    type: 'event',
    title: 'Morning Yoga in the Park',
    description: 'Free community yoga classes every Saturday at 8AM.',
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300&h=200&fit=crop',
    engagement: 'Weekly • Open to all',
    badge: 'Event',
    badgeColor: 'bg-green-500'
  },
]

export function FeaturedContent() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 antialiased">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-orange-500" />
        <h2 className="font-bold text-lg text-gray-900 antialiased">Featured</h2>
      </div>
      
      <div className="flex flex-col gap-4">
        {featuredContent.map((item) => (
          <div key={item.id} className="flex gap-3 cursor-pointer group antialiased py-2">
            {/* Thumbnail */}
            <div className="flex-shrink-0">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-14 h-14 rounded-lg object-cover"
              />
            </div>
            
            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-1">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm text-gray-900 truncate group-hover:text-blue-600 transition-colors antialiased">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2 antialiased">
                    {item.description}
                  </p>
                </div>
                <Badge className={`${item.badgeColor} text-white text-xs px-2 py-1 ml-2 flex-shrink-0 antialiased`}>
                  {item.badge}
                </Badge>
              </div>
              
              {/* Engagement */}
              <div className="flex items-center gap-2 text-xs text-gray-500 antialiased mt-1">
                {item.type === 'trending' && <Users className="w-3 h-3" />}
                {item.type === 'business' && <Star className="w-3 h-3" />}
                {item.type === 'event' && <Calendar className="w-3 h-3" />}
                <span>{item.engagement}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* View More */}
      <Button 
        variant="ghost" 
        className="w-full mt-4 text-blue-600 hover:bg-blue-50 hover:text-blue-700 transition-smooth antialiased"
      >
        <ExternalLink className="w-4 h-4 mr-2" />
        View all featured content
      </Button>
    </div>
  )
} 
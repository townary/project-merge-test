import React, { useState } from 'react';
import { Search, MapPin, Phone, Mail, Globe, Star, Clock, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Business {
  id: string;
  name: string;
  category: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  rating: number;
  reviewCount: number;
  hours: string;
  image: string;
  isOpen: boolean;
}

interface BusinessProps {
  onBusinessClick?: (businessId: string) => void;
}

const mockBusinesses: Business[] = [
  {
    id: '1',
    name: 'Jasper Coffee Co.',
    category: 'Food & Beverage',
    description: 'Artisanal coffee shop serving locally roasted beans and fresh pastries.',
    address: '123 Main St, Jasper, IN 47546',
    phone: '(000) 000-0123',
    email: 'hello@jaspercoffee.com',
    website: 'https://jaspercoffee.com',
    rating: 4.8,
    reviewCount: 127,
    hours: '6:00 AM - 8:00 PM',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop',
    isOpen: true
  },
  {
    id: '2',
    name: 'Dubois County Hardware',
    category: 'Home & Garden',
    description: 'Family-owned hardware store with everything you need for home improvement.',
    address: '456 Oak Ave, Jasper, IN 47546',
    phone: '(000) 000-0456',
    email: 'info@duboishardware.com',
    rating: 4.6,
    reviewCount: 89,
    hours: '7:00 AM - 7:00 PM',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
    isOpen: true
  },
  {
    id: '3',
    name: 'St. Charles Medical Center',
    category: 'Healthcare',
    description: 'Comprehensive medical services and emergency care for the community.',
    address: '789 Hospital Dr, Jasper, IN 47546',
    phone: '(000) 000-0789',
    email: 'contact@stcharlesmedical.com',
    rating: 4.7,
    reviewCount: 234,
    hours: '24/7',
    image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=300&fit=crop',
    isOpen: true
  },
  {
    id: '4',
    name: 'Jasper Public Library',
    category: 'Education',
    description: 'Community library offering books, digital resources, and educational programs.',
    address: '321 Library Ln, Jasper, IN 47546',
    phone: '(000) 000-0321',
    email: 'info@jasperlibrary.org',
    rating: 4.9,
    reviewCount: 156,
    hours: '9:00 AM - 9:00 PM',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=400&h=300&fit=crop',
    isOpen: false
  },
  {
    id: '5',
    name: 'County Auto Repair',
    category: 'Automotive',
    description: 'Professional auto repair and maintenance services with certified mechanics.',
    address: '654 Mechanic St, Jasper, IN 47546',
    phone: '(000) 000-0654',
    email: 'service@countyauto.com',
    rating: 4.5,
    reviewCount: 78,
    hours: '8:00 AM - 6:00 PM',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop',
    isOpen: true
  }
];

export function Business({ onBusinessClick }: BusinessProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);

  const filteredBusinesses = mockBusinesses.filter(business =>
    business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    business.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    business.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBusinessClick = (business: Business) => {
    if (onBusinessClick) {
      onBusinessClick(business.id);
    } else {
      setSelectedBusiness(business);
    }
  };

  const handleBackClick = () => {
    setSelectedBusiness(null);
  };

  const handleCallClick = (phone: string, e: React.MouseEvent) => {
    e.stopPropagation();
    window.location.href = `tel:${phone}`;
  };

  const handleDirectionsClick = (address: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
  };

  if (selectedBusiness) {
    return (
      <div className="space-y-6">
        <Button
          variant="ghost"
          onClick={handleBackClick}
          className="mb-4 text-gray-600 hover:text-gray-800"
        >
          ← Back to Businesses
        </Button>
        
        <Card className="overflow-hidden">
          <div className="relative h-64">
            <img
              src={selectedBusiness.image}
              alt={selectedBusiness.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4">
              <Badge variant={selectedBusiness.isOpen ? "default" : "secondary"}>
                {selectedBusiness.isOpen ? 'Open' : 'Closed'}
              </Badge>
            </div>
          </div>
          
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  {selectedBusiness.name}
                </CardTitle>
                <p className="text-gray-600 mt-1">{selectedBusiness.category}</p>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{selectedBusiness.rating}</span>
                <span className="text-gray-500">({selectedBusiness.reviewCount})</span>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <p className="text-gray-700 leading-relaxed">
              {selectedBusiness.description}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-medium text-gray-900">Address</p>
                  <p className="text-gray-600">{selectedBusiness.address}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-medium text-gray-900">Phone</p>
                  <p className="text-gray-600">{selectedBusiness.phone}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-medium text-gray-900">Email</p>
                  <p className="text-gray-600">{selectedBusiness.email}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-medium text-gray-900">Hours</p>
                  <p className="text-gray-600">{selectedBusiness.hours}</p>
                </div>
              </div>
            </div>
            
            {selectedBusiness.website && (
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-medium text-gray-900">Website</p>
                  <a 
                    href={selectedBusiness.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    Visit Website
                  </a>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">Local Businesses</h1>
        <p className="text-gray-600">Discover and connect with businesses in Dubois County</p>
      </div>
      
      {/* Search Bar */}
      <div className="relative max-w-2xl">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <Input
          type="text"
          placeholder="Search businesses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 pr-4 py-3 text-lg"
        />
      </div>
      
      {/* Results Count */}
      <div className="text-gray-600">
        {filteredBusinesses.length} business{filteredBusinesses.length !== 1 ? 'es' : ''} found
      </div>
      
      {/* Business List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 pr-8">
        {filteredBusinesses.map((business) => (
          <Card 
            key={business.id} 
            className="cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group overflow-hidden border-0 shadow-md"
            onClick={() => handleBusinessClick(business)}
          >
            <div className="relative">
              <img
                src={business.image}
                alt={business.name}
                className="w-full h-52 object-cover"
              />
              <div className="absolute top-3 right-3">
                <Badge variant={business.isOpen ? "default" : "secondary"} className="text-xs font-medium">
                  {business.isOpen ? 'Open' : 'Closed'}
                </Badge>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            <CardContent className="p-5">
              <div className="space-y-4">
                {/* Title and Rating */}
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                      {business.name}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1 font-medium">{business.category}</p>
                  </div>
                  <div className="flex items-center gap-1 ml-3">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-sm">{business.rating}</span>
                    <span className="text-gray-500 text-xs">({business.reviewCount})</span>
                  </div>
                </div>
                
                {/* Description */}
                <p className="text-gray-700 text-sm leading-relaxed line-clamp-2">
                  {business.description}
                </p>
                
                {/* Key Info with Icons */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <span className="truncate">{business.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <span>{business.hours}</span>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3 pt-3">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 text-sm font-medium hover:bg-blue-50 hover:border-blue-200"
                    onClick={(e) => handleCallClick(business.phone, e)}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 text-sm font-medium hover:bg-blue-50 hover:border-blue-200"
                    onClick={(e) => handleDirectionsClick(business.address, e)}
                  >
                    <Navigation className="w-4 h-4 mr-2" />
                    Directions
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {filteredBusinesses.length === 0 && (
        <div className="text-center py-16">
          <Search className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h3 className="text-xl font-semibold text-gray-900 mb-3">No businesses found</h3>
          <p className="text-gray-600 text-lg">Try adjusting your search terms</p>
        </div>
      )}
    </div>
  );
} 
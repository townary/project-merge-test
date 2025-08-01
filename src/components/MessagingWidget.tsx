import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { 
  MessageCircle, 
  Search, 
  MoreHorizontal, 
  ChevronUp, 
  ChevronDown,
  Filter,
  X,
  Send,
  ImageIcon,
  Paperclip,
  Smile
} from 'lucide-react'

// Mock data for messages
const mockMessages = [
  {
    id: 1,
    name: 'Ashley Clancy',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
    lastMessage: 'You: Hi Ashley, I hope you\'re having a great day! I\'m...',
    timestamp: 'Jul 29',
    isOnline: false,
    unread: 0
  },
  {
    id: 2,
    name: 'Alexandra Conley',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
    lastMessage: 'Sponsored Find your Ohio today!',
    timestamp: 'Jul 28',
    isOnline: false,
    unread: 0,
    isSponsored: true
  },
  {
    id: 3,
    name: 'Troy Varela',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
    lastMessage: 'You: Hi Troy, it\'s great to connect with you. Looking...',
    timestamp: 'Jul 25',
    isOnline: true,
    unread: 2
  },
  {
    id: 4,
    name: 'Natasha Carlton',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face',
    lastMessage: 'You: Hi Natasha, it\'s great to connect with you. Looking...',
    timestamp: 'Jul 24',
    isOnline: true,
    unread: 0
  },
  {
    id: 5,
    name: 'Luis Saavedra',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
    lastMessage: 'You: Hi Luis, I hope you are having a great day! I\'m...',
    timestamp: 'Jul 22',
    isOnline: false,
    unread: 1
  },
  {
    id: 6,
    name: 'Shantan Ramasahayam',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
    lastMessage: 'You: Hi Shantan, I wanted to connect because I\'m...',
    timestamp: 'Jul 18',
    isOnline: false,
    unread: 0
  },
  {
    id: 7,
    name: 'Pruthvi Thumar',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&crop=face',
    lastMessage: 'Pruthvi: Hello @Kranthi Kumar Dunna, Good...',
    timestamp: 'Jul 18',
    isOnline: true,
    unread: 3
  },
  {
    id: 8,
    name: 'Griffin Heyrich',
    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=40&h=40&fit=crop&crop=face',
    lastMessage: 'You: Hi Griffin, I wanted to connect because I\'m...',
    timestamp: 'Jul 18',
    isOnline: false,
    unread: 0
  },
  {
    id: 9,
    name: 'Chris Dawson',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&crop=face',
    lastMessage: 'You: Hi Chris, I hope you\'re having a great week! I\'m...',
    timestamp: 'Jul 17',
    isOnline: false,
    unread: 0
  }
]

// Mock conversation data
const mockConversations = {
  1: [
    { id: 1, sender: 'Ashley Clancy', message: 'Hi there! Thanks for connecting.', timestamp: '10:30 AM', isMe: false },
    { id: 2, sender: 'You', message: 'Hi Ashley! Great to connect with you. How are you doing?', timestamp: '10:32 AM', isMe: true },
    { id: 3, sender: 'Ashley Clancy', message: 'I\'m doing well, thanks! I saw your profile and was impressed by your work.', timestamp: '10:35 AM', isMe: false },
    { id: 4, sender: 'You', message: 'Thank you! I\'d love to learn more about your experience too.', timestamp: '10:37 AM', isMe: true },
    { id: 5, sender: 'Ashley Clancy', message: 'Absolutely! Let\'s schedule a call sometime this week.', timestamp: '10:40 AM', isMe: false }
  ],
  3: [
    { id: 1, sender: 'Troy Varela', message: 'Hey! Thanks for the connection request.', timestamp: '2:15 PM', isMe: false },
    { id: 2, sender: 'You', message: 'Hi Troy! I came across your profile and was impressed by your background.', timestamp: '2:18 PM', isMe: true },
    { id: 3, sender: 'Troy Varela', message: 'That\'s very kind of you! I\'d love to learn more about your work as well.', timestamp: '2:20 PM', isMe: false },
    { id: 4, sender: 'You', message: 'Great! I\'m currently working on some exciting projects. Would love to share more.', timestamp: '2:22 PM', isMe: true }
  ],
  7: [
    { id: 1, sender: 'Pruthvi Thumar', message: 'Hello @Kranthi Kumar Dunna, Good to connect with you!', timestamp: '9:45 AM', isMe: false },
    { id: 2, sender: 'You', message: 'Hi Pruthvi! Great to connect with you too. How are you doing?', timestamp: '9:47 AM', isMe: true },
    { id: 3, sender: 'Pruthvi Thumar', message: 'I\'m doing well! I noticed we have similar interests in technology.', timestamp: '9:50 AM', isMe: false },
    { id: 4, sender: 'You', message: 'Absolutely! I\'d love to discuss potential collaborations.', timestamp: '9:52 AM', isMe: true },
    { id: 5, sender: 'Pruthvi Thumar', message: 'That sounds great! Let\'s connect soon.', timestamp: '9:55 AM', isMe: false }
  ]
}

export function MessagingWidget() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [activeTab, setActiveTab] = useState<'focused' | 'other'>('focused')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null)
  const [newMessage, setNewMessage] = useState('')

  const totalUnread = mockMessages.reduce((sum, message) => sum + message.unread, 0)

  const filteredMessages = mockMessages.filter(message =>
    message.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    message.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const selectedContact = selectedConversation ? mockMessages.find(m => m.id === selectedConversation) : null
  const currentConversation = selectedConversation ? mockConversations[selectedConversation as keyof typeof mockConversations] || [] : []

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="flex gap-4">
        {/* Separate Conversation Box - Positioned to the left */}
        {selectedConversation && (
          <Card className="w-80 h-[500px] bg-white shadow-2xl border border-gray-200 rounded-t-xl flex flex-col">
            {/* Conversation Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-8 w-8 p-0"
                  onClick={() => setSelectedConversation(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
                <div className="relative">
                  <img
                    src={selectedContact?.avatar}
                    alt={selectedContact?.name}
                    className="w-8 h-8 rounded-full"
                  />
                  {selectedContact?.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-gray-900">{selectedContact?.name}</h3>
                  <p className="text-xs text-gray-500">{selectedContact?.isOnline ? 'Online' : 'Offline'}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {currentConversation.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[70%] ${msg.isMe ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-900'} rounded-lg px-3 py-2`}>
                    <p className="text-sm">{msg.message}</p>
                    <p className="text-xs opacity-70 mt-1">{msg.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Write a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="flex-1"
                />
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <ImageIcon className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Smile className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 w-8 p-0"
                    disabled={!newMessage.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Main Messaging Widget - Always in the same position */}
        {isExpanded ? (
          <Card className="w-80 h-[500px] bg-white shadow-2xl border border-gray-200 rounded-t-xl flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
                    alt="Profile"
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-gray-900">Messaging</h3>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-8 w-8 p-0"
                  onClick={() => setIsExpanded(false)}
                >
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Search */}
            <div className="p-4 border-b border-gray-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search messages"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-10 h-9 text-sm"
                />
                <Button variant="ghost" size="sm" className="absolute right-1 top-1/2 transform -translate-y-1/2 h-7 w-7 p-0">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-100">
              <button
                onClick={() => setActiveTab('focused')}
                className={`flex-1 py-3 text-sm font-medium transition-colors ${
                  activeTab === 'focused'
                    ? 'text-green-600 border-b-2 border-green-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Focused
              </button>
              <button
                onClick={() => setActiveTab('other')}
                className={`flex-1 py-3 text-sm font-medium transition-colors ${
                  activeTab === 'other'
                    ? 'text-green-600 border-b-2 border-green-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Other
              </button>
            </div>

            {/* Message List */}
            <div className="flex-1 overflow-y-auto">
              {filteredMessages.map((message) => (
                <div
                  key={message.id}
                  className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => setSelectedConversation(message.id)}
                >
                  <div className="relative flex-shrink-0">
                    <img
                      src={message.avatar}
                      alt={message.name}
                      className="w-10 h-10 rounded-full"
                    />
                    {message.isOnline && (
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-sm text-gray-900 truncate">
                        {message.name}
                      </h4>
                      <span className="text-xs text-gray-500 flex-shrink-0">{message.timestamp}</span>
                    </div>
                    <p className="text-xs text-gray-600 truncate mt-1">
                      {message.lastMessage}
                    </p>
                  </div>
                  {message.unread > 0 && (
                    <Badge className="bg-blue-500 text-white text-xs px-1.5 py-0.5 min-w-[18px] h-[18px] flex items-center justify-center">
                      {message.unread}
                    </Badge>
                  )}
                  {message.isSponsored && (
                    <Badge className="bg-gray-100 text-gray-600 text-xs px-1.5 py-0.5">
                      Sponsored
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </Card>
        ) : (
          // Collapsed messaging widget
          <Card className="bg-white shadow-lg border border-gray-200 rounded-full p-3 cursor-pointer hover:shadow-xl transition-shadow w-80"
                onClick={() => setIsExpanded(true)}>
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
                    alt="Profile"
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <span className="font-semibold text-sm text-gray-900">Messaging</span>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                  <MoreHorizontal className="h-3 w-3" />
                </Button>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                  <ChevronUp className="h-3 w-3" />
                </Button>
                {totalUnread > 0 && (
                  <Badge className="bg-red-500 text-white text-xs px-1.5 py-0.5 min-w-[18px] h-[18px] flex items-center justify-center">
                    {totalUnread}
                  </Badge>
                )}
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
} 
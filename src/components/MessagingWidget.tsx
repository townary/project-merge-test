import React, { useState, useRef, useEffect } from 'react';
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

type CurrentPage = 'news-feed' | 'business' | 'business-detail'|'events';

interface MessagingWidgetProps {
  currentPage?: CurrentPage;
}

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
    { id: 5, sender: 'Ashley Clancy', message: 'Absolutely! Let\'s schedule a call sometime this week.', timestamp: '10:40 AM', isMe: false },
    { id: 6, sender: 'You', message: 'That would be great! What days work best for you?', timestamp: '10:42 AM', isMe: true },
    { id: 7, sender: 'Ashley Clancy', message: 'I\'m free on Tuesday and Thursday afternoons. How about Tuesday at 2 PM?', timestamp: '10:45 AM', isMe: false },
    { id: 8, sender: 'You', message: 'Perfect! Tuesday at 2 PM works great for me. I\'ll send you a calendar invite.', timestamp: '10:47 AM', isMe: true },
    { id: 9, sender: 'Ashley Clancy', message: 'Excellent! Looking forward to our conversation.', timestamp: '10:50 AM', isMe: false },
    { id: 10, sender: 'You', message: 'Same here! I\'ll prepare some questions about your experience.', timestamp: '10:52 AM', isMe: true },
    { id: 11, sender: 'Ashley Clancy', message: 'That sounds perfect. I\'ll also have some questions for you.', timestamp: '10:55 AM', isMe: false },
    { id: 12, sender: 'You', message: 'Great! It\'s always good to have a mutual learning conversation.', timestamp: '10:57 AM', isMe: true },
    { id: 13, sender: 'Ashley Clancy', message: 'Absolutely! I think we\'ll both benefit from this discussion.', timestamp: '11:00 AM', isMe: false },
    { id: 14, sender: 'You', message: 'Definitely! I\'ll see you on Tuesday then.', timestamp: '11:02 AM', isMe: true },
    { id: 15, sender: 'Ashley Clancy', message: 'Looking forward to it! Have a great rest of your day.', timestamp: '11:05 AM', isMe: false }
  ],
  3: [
    { id: 1, sender: 'Troy Varela', message: 'Hey! Thanks for the connection request.', timestamp: '2:15 PM', isMe: false },
    { id: 2, sender: 'You', message: 'Hi Troy! I came across your profile and was impressed by your background.', timestamp: '2:18 PM', isMe: true },
    { id: 3, sender: 'Troy Varela', message: 'That\'s very kind of you! I\'d love to learn more about your work as well.', timestamp: '2:20 PM', isMe: false },
    { id: 4, sender: 'You', message: 'Great! I\'m currently working on some exciting projects. Would love to share more.', timestamp: '2:22 PM', isMe: true },
    { id: 5, sender: 'Troy Varela', message: 'That sounds interesting! What kind of projects are you working on?', timestamp: '2:25 PM', isMe: false },
    { id: 6, sender: 'You', message: 'I\'m working on a new web application using React and Node.js. It\'s a social platform for local communities.', timestamp: '2:28 PM', isMe: true },
    { id: 7, sender: 'Troy Varela', message: 'That sounds really cool! I\'ve been working with React too. What challenges have you faced?', timestamp: '2:30 PM', isMe: false },
    { id: 8, sender: 'You', message: 'The biggest challenge has been optimizing performance for real-time features. How about you?', timestamp: '2:32 PM', isMe: true },
    { id: 9, sender: 'Troy Varela', message: 'I\'ve been dealing with state management complexity. Redux can be tricky sometimes.', timestamp: '2:35 PM', isMe: false },
    { id: 10, sender: 'You', message: 'I know what you mean! I switched to Zustand recently and it\'s much simpler.', timestamp: '2:37 PM', isMe: true },
    { id: 11, sender: 'Troy Varela', message: 'Really? I\'ve heard good things about Zustand. Maybe we should discuss this more.', timestamp: '2:40 PM', isMe: false },
    { id: 12, sender: 'You', message: 'Absolutely! I\'d be happy to share my experience with it.', timestamp: '2:42 PM', isMe: true },
    { id: 13, sender: 'Troy Varela', message: 'Great! Let\'s schedule a call to discuss this further.', timestamp: '2:45 PM', isMe: false },
    { id: 14, sender: 'You', message: 'Perfect! When would work best for you?', timestamp: '2:47 PM', isMe: true },
    { id: 15, sender: 'Troy Varela', message: 'How about Friday afternoon? Around 3 PM?', timestamp: '2:50 PM', isMe: false },
    { id: 16, sender: 'You', message: 'Friday at 3 PM works perfectly for me!', timestamp: '2:52 PM', isMe: true },
    { id: 17, sender: 'Troy Varela', message: 'Excellent! I\'ll send you a meeting link.', timestamp: '2:55 PM', isMe: false },
    { id: 18, sender: 'You', message: 'Looking forward to our discussion!', timestamp: '2:57 PM', isMe: true },
    { id: 19, sender: 'Troy Varela', message: 'Same here! Talk to you Friday.', timestamp: '3:00 PM', isMe: false }
  ],
  7: [
    { id: 1, sender: 'Pruthvi Thumar', message: 'Hello @Kranthi Kumar Dunna, Good to connect with you!', timestamp: '9:45 AM', isMe: false },
    { id: 2, sender: 'You', message: 'Hi Pruthvi! Great to connect with you too. How are you doing?', timestamp: '9:47 AM', isMe: true },
    { id: 3, sender: 'Pruthvi Thumar', message: 'I\'m doing well! I noticed we have similar interests in technology.', timestamp: '9:50 AM', isMe: false },
    { id: 4, sender: 'You', message: 'Absolutely! I\'d love to discuss potential collaborations.', timestamp: '9:52 AM', isMe: true },
    { id: 5, sender: 'Pruthvi Thumar', message: 'That sounds great! Let\'s connect soon.', timestamp: '9:55 AM', isMe: false },
    { id: 6, sender: 'You', message: 'What areas of technology are you most interested in?', timestamp: '9:57 AM', isMe: true },
    { id: 7, sender: 'Pruthvi Thumar', message: 'I\'m particularly interested in AI/ML and web development. How about you?', timestamp: '10:00 AM', isMe: false },
    { id: 8, sender: 'You', message: 'Same here! I\'ve been working on some AI projects recently.', timestamp: '10:02 AM', isMe: true },
    { id: 9, sender: 'Pruthvi Thumar', message: 'That\'s fascinating! What kind of AI projects?', timestamp: '10:05 AM', isMe: false },
    { id: 10, sender: 'You', message: 'I\'ve been working on natural language processing for chatbots.', timestamp: '10:07 AM', isMe: true },
    { id: 11, sender: 'Pruthvi Thumar', message: 'That\'s really interesting! I\'ve been exploring computer vision.', timestamp: '10:10 AM', isMe: false },
    { id: 12, sender: 'You', message: 'Computer vision is amazing! What applications are you working on?', timestamp: '10:12 AM', isMe: true },
    { id: 13, sender: 'Pruthvi Thumar', message: 'I\'m working on object detection for autonomous vehicles.', timestamp: '10:15 AM', isMe: false },
    { id: 14, sender: 'You', message: 'That\'s cutting-edge stuff! I\'d love to learn more about your approach.', timestamp: '10:17 AM', isMe: true },
    { id: 15, sender: 'Pruthvi Thumar', message: 'I\'d be happy to share! Maybe we could collaborate on something.', timestamp: '10:20 AM', isMe: false },
    { id: 16, sender: 'You', message: 'That would be fantastic! I think our skills would complement each other well.', timestamp: '10:22 AM', isMe: true },
    { id: 17, sender: 'Pruthvi Thumar', message: 'Absolutely! Let\'s schedule a call to discuss this further.', timestamp: '10:25 AM', isMe: false },
    { id: 18, sender: 'You', message: 'Perfect! When would work best for you?', timestamp: '10:27 AM', isMe: true },
    { id: 19, sender: 'Pruthvi Thumar', message: 'How about next Monday at 1 PM?', timestamp: '10:30 AM', isMe: false },
    { id: 20, sender: 'You', message: 'Monday at 1 PM works great for me!', timestamp: '10:32 AM', isMe: true },
    { id: 21, sender: 'Pruthvi Thumar', message: 'Excellent! I\'ll send you the meeting details.', timestamp: '10:35 AM', isMe: false },
    { id: 22, sender: 'You', message: 'Looking forward to our discussion!', timestamp: '10:37 AM', isMe: true },
    { id: 23, sender: 'Pruthvi Thumar', message: 'Same here! Talk to you Monday!', timestamp: '10:40 AM', isMe: false }
  ]
}

export function MessagingWidget({ currentPage = 'news-feed' }: MessagingWidgetProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [activeTab, setActiveTab] = useState<'focused' | 'other'>('focused')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null)
  const [newMessage, setNewMessage] = useState('')
  const messagesEndRef = React.useRef<HTMLDivElement>(null)

  const totalUnread = mockMessages.reduce((sum, message) => sum + message.unread, 0)

  const filteredMessages = mockMessages.filter(message =>
    message.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    message.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const selectedContact = selectedConversation ? mockMessages.find(m => m.id === selectedConversation) : null
  const currentConversation = selectedConversation ? mockConversations[selectedConversation as keyof typeof mockConversations] || [] : []

  // Auto-scroll to bottom when messages change
  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [currentConversation])

  return (
    <>
      {/* Separate Conversation Box - Positioned to the left */}
      {selectedConversation && (
        <div className="fixed top-400 bottom-0 z-50" style={{ 
          right: currentPage === 'business' ? 'calc(350px + 1rem)' : 'calc(28% + 1rem)', // Adjust position for business page
          width: '450px',
          maxWidth: '500px'
        }}>
          <Card className="w-full h-full bg-white shadow-2xl border border-gray-200 rounded-xl flex flex-col min-h-[600px]">
            {/* Conversation Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50/50">
              <div className="flex items-center gap-3">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-8 w-8 p-0 hover:bg-gray-200"
                  onClick={() => setSelectedConversation(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
                <div className="relative">
                  <img
                    src={selectedContact?.avatar}
                    alt={selectedContact?.name}
                    className="w-10 h-10 rounded-full border-2 border-gray-200"
                  />
                  {selectedContact?.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div className="flex flex-col">
                  <h3 className="font-semibold text-sm text-gray-900">{selectedContact?.name}</h3>
                  <p className="text-xs text-gray-500">{selectedContact?.isOnline ? 'Online' : 'Offline'}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-200">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4" style={{ minHeight: '400px', maxHeight: 'calc(100vh - 400px)' }}>
              {currentConversation.length > 0 ? (
                <div className="space-y-4">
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
                  <div ref={messagesEndRef} />
                </div>
              ) : (
                // Fixed empty state that doesn't affect layout
                <div className="flex flex-col items-center justify-center h-full space-y-4 text-gray-500">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-8 h-8 text-gray-400" />
                  </div>
                  <div className="text-center">
                    <p className="font-medium text-sm text-gray-700">Start a conversation</p>
                    <p className="text-xs text-gray-500 mt-1">Send a message to begin chatting</p>
                  </div>
                </div>
              )}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-100 bg-gray-50/30">
              <div className="flex items-center gap-3">
                <Input
                  placeholder="Write a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="flex-1 h-10 text-sm"
                />
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-200">
                    <ImageIcon className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-200">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-200">
                    <Smile className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 w-8 p-0 hover:bg-gray-200 disabled:opacity-50"
                    disabled={!newMessage.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

        {/* Main Messaging Widget - Positioned based on current page */}
        <div className="fixed top-400 bottom-0 z-50" style={{ 
          right: currentPage === 'business' ? '1rem' : '1rem',
          width: currentPage === 'business' ? '350px' : 'calc(33.333% - 2rem)', // Smaller width for business page
          maxWidth: currentPage === 'business' ? '350px' : '400px' // Smaller max width for business page
        }}>
          {isExpanded ? (
            <Card className="w-full h-full bg-white shadow-2xl border border-gray-200 rounded-xl flex flex-col">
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
          <Card className="bg-white shadow-lg border border-gray-200 rounded-xl p-3 cursor-pointer hover:shadow-xl transition-shadow w-full h-full flex items-center"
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
    </>
  )
} 
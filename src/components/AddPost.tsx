import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Image, Camera, Paperclip, Hash, Smile, Globe, Send, Users, Lock, Upload, X, FileImage, FileVideo } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { useState, useRef } from 'react'

// test for a new commit inside feature/business-jobs

export function AddPost() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [uploadType, setUploadType] = useState<'photo' | 'video' | null>(null)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isDragOver, setIsDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleUploadClick = (type: 'photo' | 'video') => {
    if (uploadType === type) {
      setUploadType(null)
    } else {
      setUploadType(type)
    }
  }

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return
    
    const newFiles = Array.from(files).filter(file => {
      if (uploadType === 'photo') {
        return file.type.startsWith('image/')
      } else if (uploadType === 'video') {
        return file.type.startsWith('video/')
      }
      return false
    })
    
    setUploadedFiles(prev => [...prev, ...newFiles])
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    handleFileSelect(e.dataTransfer.files)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleUpload = () => {
    // Here you would typically upload the files to your server
    console.log('Uploading files:', uploadedFiles)
    setUploadedFiles([])
    setUploadType(null)
  }

  return (
    <motion.div 
      className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-shadow p-6 antialiased cursor-pointer"
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      layout
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Compact Layout (Always Visible) */}
      <motion.div 
        className="flex items-center gap-4"
        layout
      >
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="User avatar"
          className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-100 shadow-sm"
        />
        <div className="flex-1 relative">
          <Input
            type="text"
            placeholder="What's on your mind, Kranthi?"
            className="rounded-full bg-gray-50 border border-gray-200 pl-6 pr-12 text-base h-12 focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:shadow-md transition-smooth antialiased text-gray-900 placeholder:text-gray-600 shadow-sm"
          />
          <Smile className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 cursor-pointer hover:text-gray-700 hover:scale-110 transition-all" />
        </div>
      </motion.div>
      
      {/* Expandable Section */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ 
              opacity: 1, 
              height: "auto", 
              marginTop: 16,
              transition: { 
                opacity: { delay: 0.1 },
                height: { type: "spring", stiffness: 300, damping: 30 },
                marginTop: { delay: 0.05 }
              }
            }}
            exit={{ 
              opacity: 0, 
              height: 0, 
              marginTop: 0,
              transition: { 
                opacity: { duration: 0.1 },
                height: { type: "spring", stiffness: 300, damping: 30 },
                marginTop: { duration: 0.05 }
              }
            }}
            className="overflow-hidden"
          >
            {/* Divider */}
            <motion.div 
              className="border-t border-gray-100 mb-4"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.2, duration: 0.3 }}
            />
            
            {/* Action row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 flex-wrap">
                <Button 
                  variant="ghost" 
                  className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-xl transition-smooth antialiased ${
                    uploadType === 'photo' 
                      ? 'bg-blue-50 text-blue-700 hover:bg-blue-100' 
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                  onClick={() => handleUploadClick('photo')}
                >
                  <Image className="w-6 h-6 text-blue-500" /> 
                  Photo
                </Button>
                <Button 
                  variant="ghost" 
                  className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-xl transition-smooth antialiased ${
                    uploadType === 'video' 
                      ? 'bg-green-50 text-green-700 hover:bg-green-100' 
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                  onClick={() => handleUploadClick('video')}
                >
                  <Camera className="w-6 h-6 text-green-500" /> 
                  Video
                </Button>
                <Button variant="ghost" className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm rounded-xl transition-smooth antialiased">
                  <Paperclip className="w-6 h-6 text-orange-500" /> 
                  File
                </Button>
                <Button variant="ghost" className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm rounded-xl transition-smooth antialiased">
                  <Hash className="w-6 h-6 text-purple-500" /> 
                  Tag
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm rounded-xl transition-smooth antialiased">
                      <Globe className="w-6 h-6 text-gray-600" /> 
                      Public
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 antialiased shadow-lg">
                    <DropdownMenuItem className="flex items-center gap-2 text-gray-800 antialiased">
                      <Globe className="w-4 h-4" />
                      Public
                    </DropdownMenuItem>
                    <DropdownMenuItem className="flex items-center gap-2 text-gray-800 antialiased">
                      <Users className="w-4 h-4" />
                      Friends
                    </DropdownMenuItem>
                    <DropdownMenuItem className="flex items-center gap-2 text-gray-800 antialiased">
                      <Lock className="w-4 h-4" />
                      Only Me
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              
              {/* Post Button */}
              <Button className="bg-blue-600 hover:bg-blue-700 hover:shadow-md text-white font-semibold px-6 py-2 rounded-xl transition-smooth flex items-center gap-2 shadow-sm antialiased">
                <Send className="w-4 h-4" />
                Post
              </Button>
            </div>

            {/* File Upload Accordion */}
            <AnimatePresence>
              {uploadType && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ 
                    opacity: 1, 
                    height: "auto", 
                    marginTop: 16,
                    transition: { 
                      opacity: { delay: 0.1 },
                      height: { type: "spring", stiffness: 300, damping: 30 },
                      marginTop: { delay: 0.05 }
                    }
                  }}
                  exit={{ 
                    opacity: 0, 
                    height: 0, 
                    marginTop: 0,
                    transition: { 
                      opacity: { duration: 0.1 },
                      height: { type: "spring", stiffness: 300, damping: 30 },
                      marginTop: { duration: 0.05 }
                    }
                  }}
                  className="overflow-hidden"
                >
                  {/* Upload Section Divider */}
                  <motion.div 
                    className="border-t border-gray-100 mb-4"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.2, duration: 0.3 }}
                  />
                  
                  {/* Upload Area */}
                  <div className="space-y-4">
                    {/* Drag & Drop Area */}
                    <div
                      className={`border-2 border-dashed rounded-xl p-6 text-center transition-all duration-200 ${
                        isDragOver 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-300 hover:border-gray-400 bg-gray-50'
                      }`}
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                    >
                      <div className="flex flex-col items-center gap-3">
                        <div className={`p-3 rounded-full ${
                          uploadType === 'photo' ? 'bg-blue-100' : 'bg-green-100'
                        }`}>
                          {uploadType === 'photo' ? (
                            <FileImage className="w-8 h-8 text-blue-600" />
                          ) : (
                            <FileVideo className="w-8 h-8 text-green-600" />
                          )}
                        </div>
                        <div>
                          <p className="text-gray-900 font-medium mb-1">
                            Drop your {uploadType === 'photo' ? 'images' : 'videos'} here
                          </p>
                          <p className="text-sm text-gray-500 mb-4">
                            or click to browse files
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          onClick={() => fileInputRef.current?.click()}
                          className="bg-white border-gray-300 hover:bg-gray-50"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Choose Files
                        </Button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          multiple
                          accept={uploadType === 'photo' ? 'image/*' : 'video/*'}
                          onChange={(e) => handleFileSelect(e.target.files)}
                          className="hidden"
                        />
                      </div>
                    </div>

                    {/* File Preview */}
                    {uploadedFiles.length > 0 && (
                      <motion.div 
                        className="space-y-3"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-gray-900">Selected Files:</h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setUploadedFiles([])}
                            className="text-gray-500 hover:text-red-500 text-sm"
                          >
                            Clear All
                          </Button>
                        </div>
                        <div className="space-y-2 max-h-40 overflow-y-auto">
                          {uploadedFiles.map((file, index) => (
                            <motion.div 
                              key={index} 
                              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                            >
                              <div className="flex items-center gap-3">
                                {uploadType === 'photo' ? (
                                  <FileImage className="w-5 h-5 text-blue-500" />
                                ) : (
                                  <FileVideo className="w-5 h-5 text-green-500" />
                                )}
                                <div>
                                  <p className="text-sm font-medium text-gray-900">{file.name}</p>
                                  <p className="text-xs text-gray-500">
                                    {(file.size / 1024 / 1024).toFixed(2)} MB
                                  </p>
                                </div>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFile(index)}
                                className="text-gray-500 hover:text-red-500 p-1"
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Upload Action Buttons */}
                    {uploadedFiles.length > 0 && (
                      <motion.div 
                        className="flex justify-end gap-2 pt-2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <Button
                          variant="outline"
                          onClick={() => {
                            setUploadedFiles([])
                            setUploadType(null)
                          }}
                          className="border-gray-300 hover:bg-gray-50"
                        >
                          Cancel
                        </Button>
                        <Button
                          onClick={handleUpload}
                          className={`${
                            uploadType === 'photo' 
                              ? 'bg-blue-600 hover:bg-blue-700' 
                              : 'bg-green-600 hover:bg-green-700'
                          } text-white`}
                        >
                          Upload {uploadedFiles.length > 0 && `(${uploadedFiles.length})`}
                        </Button>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
} 
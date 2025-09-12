import React from 'react'
import { motion } from 'framer-motion'

function VideoGallery() {
    const video = {
        id: 1,
        title: "My Featured Video",
        description: "Check out my latest content on YouTube",
        url: "https://www.youtube.com/embed/-JOFDwif9Ms",
        youtubeUrl: "https://youtube.com/shorts/-JOFDwif9Ms?feature=share"
    }

    return (
        <div className="min-h-screen bg-gray-50 py-16 px-4">
            {/* Hero Section */}
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="container mx-auto mb-12"
            >
                <div className="text-center">
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4"
                    >
                        Video Gallery
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="text-lg text-gray-600 max-w-2xl mx-auto"
                    >
                        Watch my latest video content and stay tuned for more updates!
                    </motion.p>
                </div>
            </motion.div>

            {/* Single Video Display */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="container mx-auto max-w-4xl"
            >
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                        delay: 0.3, 
                        duration: 0.5,
                        ease: "easeOut"
                    }}
                    whileHover={{ 
                        scale: 1.01,
                        transition: { duration: 0.3 }
                    }}
                    className="bg-white rounded-xl shadow-2xl overflow-hidden"
                >
                    {/* Video Embed */}
                    <div className="relative aspect-video bg-gray-100">
                        <iframe
                            src={video.url}
                            title={video.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full"
                            style={{ border: 'none' }}
                        ></iframe>
                    </div>

                    {/* Video Info */}
                    <div className="p-8">
                        <div className="flex items-start justify-between mb-4">
                            <h3 className="text-2xl font-bold text-gray-800">
                                {video.title}
                            </h3>
                            <span className="text-xs px-4 py-2 rounded-full font-medium bg-yellow-100 text-yellow-800">
                                Featured
                            </span>
                        </div>
                        <p className="text-gray-600 text-lg mb-6">
                            {video.description}
                        </p>
                        
                        {/* Watch on YouTube Link */}
                        <motion.a
                            href={video.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
                        >
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                            </svg>
                            Watch on YouTube
                        </motion.a>
                    </div>
                </motion.div>
            </motion.div>

            {/* YouTube Channel CTA */}
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="container mx-auto mt-16"
            >
                <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-center text-white">
                    <h2 className="text-2xl lg:text-3xl font-bold mb-4">
                        Want to see more content?
                    </h2>
                    <p className="text-lg mb-6 opacity-90">
                        Subscribe to my YouTube channel for weekly tutorials, live coding sessions, and tech talks!
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white text-red-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center gap-3"
                        onClick={() => window.open('https://www.youtube.com/@yourchannel', '_blank')}
                    >
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                        Subscribe on YouTube
                    </motion.button>
                </div>
            </motion.div>
        </div>
    )
}

export default VideoGallery
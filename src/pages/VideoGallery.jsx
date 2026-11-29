import React from 'react'
import { motion } from 'framer-motion'

function VideoGallery() {
  const videos = [
    {
      id: 1,
      title: 'Featured Project Walkthrough',
      description: 'Watch my latest project showcase and demo on YouTube',
      url: 'https://www.youtube.com/embed/WquZLSuSJwM',
      youtubeUrl: 'https://youtu.be/WquZLSuSJwM',
      badge: 'Latest',
    },
    {
      id: 2,
      title: 'My Featured Video',
      description: 'Check out my previous content on YouTube',
      url: 'https://www.youtube.com/embed/-JOFDwif9Ms',
      youtubeUrl: 'https://youtube.com/shorts/-JOFDwif9Ms?feature=share',
      badge: 'Featured',
    },
  ]

  return (
    <div className="min-h-screen">
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="section-shell py-16 sm:py-20"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3">Media</p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="display-title mb-4 text-4xl sm:text-5xl"
          >
            Video Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg text-mute"
          >
            Watch my latest video content and stay tuned for more updates!
          </motion.p>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="section-shell space-y-10 pb-16"
      >
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.15, duration: 0.5, ease: 'easeOut' }}
            className="surface mx-auto max-w-4xl overflow-hidden"
          >
            <div className="relative aspect-video bg-fog">
              <iframe
                src={video.url}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
                style={{ border: 'none' }}
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-4 flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-bold text-ink">{video.title}</h3>
                <span className="rounded-lg bg-coral-soft px-3 py-1.5 text-xs font-semibold text-coral">
                  {video.badge}
                </span>
              </div>
              <p className="mb-6 text-mute">{video.description}</p>

              <motion.a
                href={video.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary bg-coral hover:bg-coral/90"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                Watch on YouTube
              </motion.a>
            </div>
          </motion.div>
        ))}
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="section-shell pb-20"
      >
        <div className="surface mx-auto max-w-3xl border-accent/20 bg-accent-soft/20 p-8 text-center">
          <h2 className="display-title mb-4 text-2xl sm:text-3xl">Want to see more content?</h2>
          <p className="mb-6 text-mute">
            Subscribe to my YouTube channel for weekly tutorials, live coding sessions, and tech talks!
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-secondary"
            onClick={() => window.open('https://www.youtube.com/@yourchannel', '_blank')}
          >
            <svg className="h-5 w-5 text-coral" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            Subscribe on YouTube
          </motion.button>
        </div>
      </motion.section>
    </div>
  )
}

export default VideoGallery

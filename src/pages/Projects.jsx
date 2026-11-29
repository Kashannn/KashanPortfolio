import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function Projects() {
  const [filter, setFilter] = useState('all')
  
  const projects = [
    {
      id: 7,
      title: "LoopedIn",
      category: "social",
      period: "November 2025 – Present",
      description: "Location-based social networking and event discovery with real-time Socket.IO chat, Stripe ticketing, short-form video, and Google Maps proximity features.",
      image: "/assets/loopedin/loopedin_8.png",
      gradient: "from-fuchsia-500 to-cyan-500",
      features: [
        "1:1 & group chat with reactions",
        "Stripe event ticketing & payouts",
        "Short-form video module",
        "Maps-based proximity discovery"
      ],
      tech: ["Flutter", "BLoC", "Socket.IO", "Stripe", "Firebase"],
      status: "In Progress",
      link: "#"
    },
    {
      id: 1,
      title: "Global Connect",
      category: "social",
      period: "June–November 2025",
      description: "A cross-platform mobile application connecting travelers worldwide through location-based networking and cultural exchange.",
      image: "/Global Connect Cover.png",
      gradient: "from-blue-500 to-cyan-500",
      features: [
        "Location-based traveler discovery",
        "Real-time chat system",
        "Event integration with Ticketmaster",
        "Cultural tips sharing"
      ],
      tech: ["Flutter", "Dart", "Firebase", "API"],
      status: "Completed",
      link: "#"
    },
    {
      id: 2,
      title: "Arny - AI Agent",
      category: "ai",
      period: "March–June 2025",
      description: "AI-powered travel assistant iOS app with speech-to-text, intelligent processing, and voice interaction.",
      image: "/Arny App Cover.png",
      gradient: "from-purple-500 to-pink-500",
      features: [
        "Voice-interactive interface",
        "GPT-4o integration",
        "Real-time AI conversations",
        "Intelligent travel assistance"
      ],
      tech: ["Flutter", "OpenAI API", "GPT-4", "Firebase"],
      status: "Completed",
      link: "#"
    },
    {
      id: 3,
      title: "Master EM",
      category: "education",
      period: "January–March 2025",
      description: "Educational platform for content management with quiz systems, offline access, and comprehensive learning tools.",
      image: "/MasterEmCover.jpeg",
      gradient: "from-green-500 to-emerald-500",
      features: [
        "Question categorization",
        "Customizable quizzes",
        "Offline access",
        "Firebase integration"
      ],
      tech: ["Flutter", "Dart", "Firebase"],
      status: "Completed",
      link: "#"
    },
    {
      id: 4,
      title: "LookBook",
      category: "ecommerce",
      period: "September 2024 – January 2025",
      description: "Fashion Concierge mobile app for scanning clothing items at fashion expos with detailed product information.",
      image: "/LookBook Cover.png",
      gradient: "from-pink-500 to-rose-500",
      features: [
        "Barcode scanning",
        "Product comparison",
        "Designer communication",
        "Event-specific cart"
      ],
      tech: ["Flutter", "Dart", "Firebase"],
      status: "Completed",
      link: "#"
    },
    {
      id: 5,
      title: "Bundy Track",
      category: "productivity",
      period: "June–August 2024",
      description: "Work hours tracking app with secure login for employees and employers, featuring overtime management.",
      image: "/Bundy App Cover.png",
      gradient: "from-indigo-500 to-blue-500",
      features: [
        "Time tracking with stopwatch",
        "Overtime request system",
        "Employee/Employer dashboards",
        "Real-time updates"
      ],
      tech: ["Flutter", "Dart", "Firebase"],
      status: "Completed",
      link: "#"
    },
    {
      id: 6,
      title: "Resume Builder App",
      category: "productivity",
      period: "March–May 2024",
      description: "Personalized CV creation app with customizable templates and both dark and light mode support.",
      image: "/Resume Builder App Cover.png",
      gradient: "from-yellow-500 to-orange-500",
      features: [
        "Customizable templates",
        "Dark/Light mode",
        "Real-time preview",
        "PDF export"
      ],
      tech: ["Flutter", "Dart", "Firebase", "API"],
      status: "Completed",
      link: "#"
    }
  ]

  const categories = [
    { id: 'all', name: 'All Projects', count: projects.length },
    { id: 'ai', name: 'AI & ML', count: projects.filter(p => p.category === 'ai').length },
    { id: 'social', name: 'Social Apps', count: projects.filter(p => p.category === 'social').length },
    { id: 'ecommerce', name: 'E-commerce', count: projects.filter(p => p.category === 'ecommerce').length },
    { id: 'education', name: 'Education', count: projects.filter(p => p.category === 'education').length },
    { id: 'productivity', name: 'Productivity', count: projects.filter(p => p.category === 'productivity').length }
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="py-20 px-4"
      >
        <div className="container mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-5xl font-bold text-gray-800 mb-6"
          >
            My Projects
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Explore my portfolio of Flutter applications, from AI-powered solutions to social networking platforms. 
            Each project represents my commitment to creating innovative, user-centric mobile experiences.
          </motion.p>
        </div>
      </motion.section>

      {/* Filter Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="pb-12 px-4"
      >
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  filter === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md'
                }`}
              >
                {category.name} ({category.count})
              </motion.button>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Projects Grid */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="pb-20 px-4"
      >
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className={`w-full h-full hover:scale-105 transition-transform duration-300 ${
                      project.image.includes('loopedin') ? 'object-cover object-top' : 'object-cover'
                    }`}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} flex items-center justify-center`} style={{display: 'none'}}>
                    <div className="text-white text-center">
                      <div className="w-16 h-16 bg-white/20 rounded-lg mx-auto mb-2 flex items-center justify-center">
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                        </svg>
                      </div>
                      <p className="text-sm font-medium">{project.title}</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-colors duration-300"></div>
                </div>

                <div className="p-6">
                  {/* Project Header */}
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-800 leading-tight">
                      {project.title}
                    </h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      project.status === 'In Progress'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {project.status}
                    </span>
                  </div>

                  <p className="text-blue-600 text-sm font-medium mb-3">{project.period}</p>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Key Features */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-800 mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.slice(0, 2).map((feature, index) => (
                        <li key={index} className="flex items-start text-xs text-gray-600">
                          <svg className="w-3 h-3 text-green-500 mr-1 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Link
                        to={`/project/${project.id}`}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition duration-300 text-center block"
                      >
                        View Details
                      </Link>
                    </motion.div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium py-2 px-4 rounded-lg transition duration-300"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-16 px-4 bg-gradient-to-r from-blue-600 to-purple-600"
      >
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-white opacity-90 mb-8 max-w-2xl mx-auto">
            Let's discuss how I can help bring your Flutter app ideas to life with my expertise and experience.
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:kashanashraf5544@gmail.com"
            className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition duration-300 inline-block"
          >
            Get In Touch
          </motion.a>
        </div>
      </motion.section>
    </div>
  )
}

export default Projects
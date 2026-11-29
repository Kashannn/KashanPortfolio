import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function About() {
  const projects = [
    {
      id: 7,
      title: "LoopedIn",
      category: "Social Networking",
      period: "November 2025 – Present",
      description: "Location-based social networking and event discovery platform with real-time chat, Stripe ticketing, short-form video, and proximity-based discovery.",
      features: [
        "Socket.IO chat with reactions and read receipts",
        "Stripe payments and host payout workflows",
        "Short-form video with cached playback",
        "Google Maps proximity discovery"
      ],
      tech: "Flutter, Dart, BLoC, Socket.IO, Stripe, Firebase",
      image: "/loopedin/cover.png",
      gradient: "from-fuchsia-500 to-cyan-500",
      status: "In Progress"
    },
    {
      id: 1,
      title: "Global Connect",
      category: "Social Networking",
      period: "June–November 2025",
      description: "A cross-platform mobile application built with Flutter, designed to connect travelers worldwide and foster cultural exchange through location-based networking.",
      features: [
        "Location-based traveler discovery via interactive map",
        "Real-time city-wide, private, and group chats",
        "Event listings with Ticketmaster integration",
        "Cultural tips and recommendations sharing"
      ],
      tech: "Flutter, Dart, Firebase, API",
      image: "/Global Connect Cover.png",
      gradient: "from-blue-500 to-cyan-500",
      status: "Completed"
    },
    {
      id: 2,
      title: "Arny - AI Agent",
      category: "Artificial Intelligence",
      period: "March–June 2025",
      description: "AI-powered travel assistant iOS app using Flutter, integrating OpenAI APIs for speech-to-text, intelligent text processing, and text-to-speech.",
      features: [
        "Voice-interactive iOS interface",
        "GPT-4o transcribe and TTS models",
        "Real-time AI conversations",
        "Intelligent travel assistance"
      ],
      tech: "Flutter, Dart, Firebase, OpenAI API",
      image: "/Arny App Cover.png",
      gradient: "from-purple-500 to-pink-500",
      status: "Completed"
    },
    {
      id: 3,
      title: "Master EM",
      category: "Education Technology",
      period: "January–March 2025",
      description: "A Flutter-based educational app for managing content efficiently with question categorization, quizzes, and comprehensive learning tools.",
      features: [
        "Question categorization and image uploads",
        "Customizable quizzes and answer reviews",
        "Year-based summaries and offline access",
        "Visualized quiz results and Firebase integration"
      ],
      tech: "Flutter, Dart, Firebase",
      image: "/MasterEmCover.jpeg",
      gradient: "from-green-500 to-emerald-500",
      status: "Completed"
    },
    {
      id: 4,
      title: "LookBook",
      category: "E-commerce & Fashion",
      period: "September 2024 – January 2025",
      description: "Fashion Concierge mobile app allowing fashion buyers to scan clothing items at fashion expos to access detailed product information.",
      features: [
        "Barcode scanning for product information",
        "Browse, compare, and save items in cart",
        "Direct communication with designers",
        "Firebase notifications and authentication"
      ],
      tech: "Flutter, Dart, Firebase",
      image: "/LookBook Cover.png",
      gradient: "from-pink-500 to-rose-500",
      status: "Completed"
    },
    {
      id: 5,
      title: "Bundy Track",
      category: "Productivity & HR",
      period: "June–August 2024",
      description: "Work hours tracking app with secure login for employees and employers, featuring overtime management and profile handling.",
      features: [
        "Work hours tracking with stopwatch",
        "Overtime request system",
        "Employee and employer dashboards",
        "Real-time Firebase integration"
      ],
      tech: "Flutter, Dart, Firebase",
      image: "/Bundy App Cover.png",
      gradient: "from-indigo-500 to-blue-500",
      status: "Completed"
    },
    {
      id: 6,
      title: "Resume Builder App",
      category: "Productivity & Career",
      period: "March–May 2024",
      description: "Personalized CV creation app with customizable features, multiple templates, and both dark and light mode support.",
      features: [
        "Customizable font size, color, and templates",
        "Dark and light mode support",
        "Firebase backend storage",
        "Real-time resume updates"
      ],
      tech: "Flutter, Dart, Firebase, API",
      image: "/Resume Builder App Cover.png",
      gradient: "from-yellow-500 to-orange-500",
      status: "Completed"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="py-20 px-4"
      >
        <div className="container mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="mb-8"
          >
            <div className="w-40 h-40 rounded-full mx-auto mb-6 overflow-hidden shadow-xl ring-4 ring-purple-200">
              <img 
                src="/profile.png" 
                alt="Kashan Ashraf" 
                className="w-full h-full object-cover"
                style={{ objectPosition: 'center 18%' }}
                onError={(e) => {
                  // Fallback to gradient avatar if image fails to load
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center" style={{display: 'none'}}>
                <span className="text-white text-4xl font-bold">KA</span>
              </div>
            </div>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl font-bold text-gray-800 mb-6"
          >
            About Kashan Ashraf
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
          >
            I'm a Senior Flutter Developer with 4 years of experience building and shipping mobile apps 
            for Android and iOS. I enjoy turning complex ideas into clean, dependable products using 
            BLoC, Provider and GetX with Clean Architecture and MVVM. Over the years, I have worked on 
            Bluetooth hardware controls, offline SQLite3 storage, live chat with Socket.IO, payment flows 
            and OpenAI voice features, and I currently lead a Flutter team with nine apps live on the 
            App Store and Google Play.
          </motion.p>
        </div>
      </motion.section>

      {/* Education & Experience */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-16 px-4"
      >
        <div className="container mx-auto space-y-8">
          {/* Education Horizontal Row */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg shadow-xl p-6 sm:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-l-4 border-blue-500 pl-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-1">
                  Education
                </p>
                <h2 className="text-2xl font-bold text-gray-800">
                  Software Engineering
                </h2>
                <p className="text-gray-600 font-medium">
                  Riphah International University, Islamabad
                </p>
              </div>
              <div className="md:text-right">
                <span className="inline-block bg-blue-50 text-blue-700 font-semibold text-sm px-4 py-2 rounded-full">
                  Graduated: July 2023
                </span>
              </div>
            </div>
          </motion.div>

          {/* Experience */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg shadow-xl p-8"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Experience
              </h2>
              <div className="space-y-8">
                <div className="border-l-4 border-purple-500 pl-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    Team Lead Flutter
                  </h3>
                  <p className="text-purple-600 font-medium mb-1">
                    Softenium · Full-time
                  </p>
                  <p className="text-gray-500 text-sm mb-2">
                    Jul 2023 – Present · 3 yrs 5 mos · Islamabad, Pakistan · On-site
                  </p>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• Building high-performance cross-platform mobile apps using Flutter &amp; Dart</li>
                    <li>• Firebase integration, REST APIs, and scalable state management (Provider, GetX, BLoC)</li>
                    <li>• Delivering secure, user-friendly solutions with MVVM/MVC architectures</li>
                    <li>• Skilled in payment integration, AI features, and location-based services</li>
                    <li>• Collaborating remotely with global teams to ship innovative products on time</li>
                  </ul>
                </div>

                <div className="border-l-4 border-green-500 pl-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    Mobile Application Developer
                  </h3>
                  <p className="text-green-600 font-medium mb-1">
                    Upwork · Self-employed
                  </p>
                  <p className="text-gray-500 text-sm mb-2">
                    Jan 2023 – Present · 3 yrs 11 mos · Islamabad, Pakistan · Remote
                  </p>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• End-to-end Mobile Application Development &amp; Mobile Solutions for global clients</li>
                    <li>• Cross-platform Flutter apps across social, travel, AI, and e-commerce</li>
                    <li>• Stripe, Socket.IO, Google Maps &amp; Firebase integrations (including LoopedIn with Clean Architecture + BLoC)</li>
                  </ul>
                </div>

                <div className="border-l-4 border-indigo-500 pl-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    Senior Flutter Developer
                  </h3>
                  <p className="text-indigo-600 font-medium mb-1">
                    Zencloud Technologies · Full-time
                  </p>
                  <p className="text-gray-500 text-sm mb-2">
                    Nov 2025 – Aug 2026 · 10 mos · Islamabad, Pakistan · On-site
                  </p>
                </div>

                <div className="border-l-4 border-blue-500 pl-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    Software Engineer &amp; Flutter Developer
                  </h3>
                  <p className="text-blue-600 font-medium mb-1">
                    TeraBit IT · Full-time (2 yrs 1 mo)
                  </p>
                  <p className="text-gray-500 text-sm mb-2">
                    Dec 2023 – Dec 2025 · Islamabad, Pakistan · On-site
                  </p>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• <strong>Software Engineer (Jan 2024 – Dec 2025 · 2 yrs):</strong> Designed and developed high-performance mobile applications using Flutter with Firebase and Laravel backends, real-time data management, secure authentication, and efficient API communication</li>
                    <li>• <strong>Flutter Developer (Dec 2023 – Dec 2025 · 2 yrs 1 mo):</strong> Created professional mobile applications for both iOS and Android platforms</li>
                  </ul>
                </div>
              </div>
            </motion.div>
        </div>
      </motion.section>

      {/* Technical Skills */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-16 px-4 bg-white"
      >
        <div className="container mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-gray-800 mb-12"
          >
            Technical Expertise
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6"
            >
              <h3 className="text-lg font-semibold text-blue-800 mb-3">Languages & Frameworks</h3>
              <div className="flex flex-wrap gap-2">
                {["Dart", "Flutter", "Java", "C++"].map((skill, index) => (
                  <span key={index} className="bg-blue-200 text-blue-800 text-xs px-2 py-1 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6"
            >
              <h3 className="text-lg font-semibold text-green-800 mb-3">Tools & Platforms</h3>
              <div className="flex flex-wrap gap-2">
                {["Firebase", "Android Studio", "Git", "Microservices"].map((skill, index) => (
                  <span key={index} className="bg-green-200 text-green-800 text-xs px-2 py-1 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6"
            >
              <h3 className="text-lg font-semibold text-purple-800 mb-3">Databases</h3>
              <div className="flex flex-wrap gap-2">
                {["MongoDB", "MySQL", "SQLite3"].map((skill, index) => (
                  <span key={index} className="bg-purple-200 text-purple-800 text-xs px-2 py-1 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6"
            >
              <h3 className="text-lg font-semibold text-orange-800 mb-3">Specializations</h3>
              <div className="flex flex-wrap gap-2">
                {["Stripe", "Socket.IO", "Google Maps", "AI Integration", "Sentry"].map((skill, index) => (
                  <span key={index} className="bg-orange-200 text-orange-800 text-xs px-2 py-1 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Projects Portfolio */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-16 px-4"
      >
        <div className="container mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-gray-800 mb-12"
          >
            Project Portfolio
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div 
                key={project.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 group"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className={`w-full h-full group-hover:scale-110 transition-transform duration-500 ${
                      project.image.includes('loopedin') ? 'object-cover object-top' : 'object-cover'
                    }`}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} flex items-center justify-center`} style={{display: 'none'}}>
                    <div className="text-center text-white">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                      </div>
                      <p className="text-sm font-medium">{project.title}</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`text-white text-xs px-3 py-1 rounded-full font-semibold ${
                      project.status === 'In Progress' ? 'bg-amber-500' : 'bg-green-500'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 text-gray-800 text-xs px-3 py-1 rounded-full font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-blue-600 font-semibold text-sm mb-3">{project.period}</p>
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                  
                  {/* Tech Stack */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.split(', ').slice(0, 3).map((tech, techIndex) => (
                        <span key={techIndex} className="bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 text-xs px-2 py-1 rounded-full border border-blue-100">
                          {tech}
                        </span>
                      ))}
                      {project.tech.split(', ').length > 3 && (
                        <span className="text-xs text-gray-500 px-2 py-1">
                          +{project.tech.split(', ').length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Key Features Preview */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-800 mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.slice(0, 2).map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start text-xs text-gray-600">
                          <svg className="w-3 h-3 text-green-500 mr-1 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                      {project.features.length > 2 && (
                        <li className="text-xs text-gray-500 ml-4">
                          +{project.features.length - 2} more features
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Action Button */}
                  <div className="flex gap-2">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1"
                    >
                      <Link 
                        to={`/project/${project.id}`}
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 inline-flex items-center justify-center group"
                      >
                        View Details
                        <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* View All Projects Button */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/projects"
                className="bg-white text-gray-800 hover:bg-gray-100 font-bold py-4 px-8 rounded-xl transition-all duration-300 inline-flex items-center shadow-lg hover:shadow-xl border border-gray-200"
              >
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                View All Projects
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Freelance Experience */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-16 px-4 bg-white"
      >
        <div className="container mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-gray-800 mb-12"
          >
            Freelance Experience
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-8 text-white"
          >
            <h3 className="text-2xl font-bold mb-4">Freelance & Project-Based Flutter Developer</h3>
            <p className="text-lg mb-6 opacity-90">January 2024 – Present</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold mb-3">Services Offered:</h4>
                <ul className="space-y-2 text-sm">
                  <li>• End-to-end Flutter solutions</li>
                  <li>• UI/UX design to backend integration</li>
                  <li>• Travel and e-commerce applications</li>
                  <li>• AI-driven application development</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-3">Achievements:</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Multiple successful client collaborations</li>
                  <li>• High-performance, scalable applications</li>
                  <li>• Google Maps integration expertise</li>
                  <li>• Timely delivery and client satisfaction</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  )
}

export default About
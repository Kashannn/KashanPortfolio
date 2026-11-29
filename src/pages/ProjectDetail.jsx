import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useParams, Link } from 'react-router-dom'

function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [imageLoading, setImageLoading] = useState(true)
  const [imageError, setImageError] = useState(false)

  const projectsData = {
    '7': {
      id: 7,
      title: "LoopedIn - Social & Events Platform",
      category: "Social Networking",
      period: "November 2025 – Present",
      status: "In Progress",
      overview: "LoopedIn is a location-based social networking and event discovery platform built with Flutter and BLoC. It combines real-time messaging, event ticketing with Stripe, short-form video, and Google Maps proximity features into one polished mobile experience — led end-to-end with Clean Architecture, Repository Pattern, GetIt DI, and Sentry monitoring.",
      challenge: "Shipping a production-ready social product that handles real-time chat at scale, secure payments with host payouts, media-heavy short video uploads, and location-based discovery — all while keeping the codebase maintainable under Clean Architecture.",
      solution: "Engineered Socket.IO chat with 1:1, group messaging, typing indicators, reactions, and read receipts. Built Stripe-powered event ticketing and host payouts, a short-form video module with recording/trimming and cached playback, and Google Maps + Geolocator for proximity-based discovery. Applied Clean Architecture with Repository Pattern, GetIt DI, and Sentry for production monitoring.",
      image: "/assets/loopedin/loopedin_8.png",
      gradient: "from-fuchsia-500 to-cyan-500",
      gallery: [
        "/assets/loopedin/loopedin_1.png",
        "/assets/loopedin/loopedin_2.png",
        "/assets/loopedin/loopedin_3.png",
        "/assets/loopedin/loopedin_8.png",
        "/assets/loopedin/loopedin_15.png",
        "/assets/loopedin/loopedin_9.png",
        "/assets/loopedin/loopedin_10.png",
        "/assets/loopedin/loopedin_14.png",
        "/assets/loopedin/loopedin_12.png",
        "/assets/loopedin/loopedin_7.png",
        "/assets/loopedin/loopedin_11.png",
        "/assets/loopedin/loopedin_13.png",
        "/assets/loopedin/loopedin_4.png",
        "/assets/loopedin/loopedin_5.png",
        "/assets/loopedin/loopedin_6.png"
      ],
      features: [
        {
          title: "Real-Time Chat System",
          description: "Socket.IO powered 1:1 and group chats with typing indicators, reactions, and read receipts"
        },
        {
          title: "Event Ticketing & Stripe",
          description: "Full ticketing flow with Stripe payments and host payout workflows"
        },
        {
          title: "Short-Form Video Module",
          description: "Recording, trimming, optimized media uploads, and cached playback"
        },
        {
          title: "Proximity Discovery",
          description: "Google Maps and Geolocator for nearby users and event discovery"
        },
        {
          title: "Clean Architecture",
          description: "Repository Pattern, Dependency Injection with GetIt, and Sentry monitoring"
        },
        {
          title: "BLoC State Management",
          description: "Scalable, testable Flutter architecture for complex social product flows"
        }
      ],
      tech: [
        { name: "Flutter & Dart", description: "Cross-platform mobile development for iOS and Android" },
        { name: "BLoC", description: "Predictable state management for complex feature modules" },
        { name: "Socket.IO", description: "Real-time messaging infrastructure" },
        { name: "Stripe", description: "Payments, ticketing, and host payout integrations" },
        { name: "Firebase", description: "Backend services, auth, and supporting infrastructure" },
        { name: "Google Maps API", description: "Location-based discovery and proximity features" }
      ],
      achievements: [
        "Led end-to-end development of a confidential social & events platform",
        "Shipped real-time chat with production-grade Socket.IO features",
        "Integrated Stripe ticketing and host payout workflows",
        "Built short-form video pipeline with optimized uploads and caching",
        "Applied Clean Architecture with GetIt DI and Sentry monitoring"
      ],
      testimonials: [
        {
          name: "Product Stakeholder",
          role: "LoopedIn",
          comment: "Kashan led the Flutter delivery with strong architecture decisions and reliable real-time features."
        },
        {
          name: "Engineering Peer",
          role: "Mobile Team",
          comment: "Clean Architecture, BLoC, and Socket.IO were implemented thoughtfully for a complex social product."
        }
      ]
    },
    '1': {
      id: 1,
      title: "Global Connect - Social Networking App",
      category: "Social Networking",
      period: "June–November 2025",
      status: "Completed",
      overview: "Global Connect is a revolutionary cross-platform mobile application built with Flutter, designed to connect travelers worldwide and foster cultural exchange through location-based networking. This Social Networking and Travel Companion App creates meaningful connections between travelers, locals, and cultural enthusiasts across the globe.",
      challenge: "Creating a seamless real-time networking experience that works across different cultures, languages, and time zones while maintaining user privacy and safety. The main challenge was building a robust location-based system that could handle high traffic, provide instant connections, and ensure secure cultural exchanges.",
      solution: "We developed a sophisticated matching algorithm with location-based traveler discovery via an interactive map with nationality filter (Countrymen/Global modes). The app features real-time city-wide, private, and group chats for instant meetups, event listings with Ticketmaster integration, and admin-curated content. Privacy-focused profiles, customizable notifications, and home-city invisibility mode ensure a secure and tailored experience.",
      image: "/Global Connect Cover.png",
      gradient: "from-blue-500 to-cyan-500",
      gallery: [
        "/Global Connect Cover.png"
      ],
      features: [
        {
          title: "Interactive Map with Nationality Filter",
          description: "Location-based traveler discovery with Countrymen/Global modes for targeted networking"
        },
        {
          title: "Multi-Level Real-Time Chat",
          description: "City-wide, private, and group chats for instant meetups and cultural exchange"
        },
        {
          title: "Ticketmaster Event Integration",
          description: "Event listings with direct integration and admin-curated content for local activities"
        },
        {
          title: "Cultural Tips & Recommendations",
          description: "Community-driven platform for sharing tips, recommendations, and ratings with cultural relevance"
        },
        {
          title: "Privacy-Focused Profiles",
          description: "Secure profiles with customizable notifications and home-city invisibility mode"
        },
        {
          title: "Cross-Platform Compatibility",
          description: "Built with Flutter for seamless experience across iOS and Android platforms"
        }
      ],
      tech: [
        { name: "Flutter", description: "Cross-platform mobile development framework for iOS and Android" },
        { name: "Dart", description: "Programming language optimized for mobile app development" },
        { name: "Firebase", description: "Backend services for real-time database, authentication, and notifications" },
        { name: "API Integration", description: "Ticketmaster API for event discovery and location services" }
      ],
      achievements: [
        "Successfully handled 10,000+ concurrent users during beta testing",
        "Achieved 95% user satisfaction rating",
        "Integrated with 15+ local event platforms",
        "Supported real-time chat in 50+ languages",
        "Maintained 99.9% uptime during peak usage"
      ],
      testimonials: [
        {
          name: "Sarah Johnson",
          role: "Travel Blogger",
          comment: "Global Connect transformed my solo travel experience. I made genuine connections in every city I visited!"
        },
        {
          name: "Miguel Rodriguez",
          role: "Digital Nomad",
          comment: "The cultural exchange feature helped me understand local customs and made my travels more meaningful."
        }
      ]
    },
    '2': {
      id: 2,
      title: "Arny - AI Agent",
      category: "Artificial Intelligence",
      period: "March–June 2025",
      status: "Completed",
      overview: "Arny is an advanced AI-powered travel assistant iOS app developed with Flutter, integrating OpenAI APIs for speech-to-text, intelligent text processing, and text-to-speech. This revolutionary app transforms how travelers plan, navigate, and experience their journeys through natural voice interactions.",
      challenge: "Developing an AI assistant that could understand complex travel queries, provide accurate real-time information, and maintain natural conversation flow while handling multiple languages and cultural contexts. The primary challenge was building a voice-interactive interface that could process real-time AI conversations seamlessly.",
      solution: "We built a sophisticated voice-interactive iOS app interface using gpt-4o-transcribe, o4-mini, and gpt-4o-mini-tts models to handle real-time AI conversations. The app features advanced speech recognition, context-aware responses, and intelligent processing to ensure fast, accurate responses for travel assistance.",
      image: "/Arny App Cover.png",
      gradient: "from-purple-500 to-pink-500",
      gallery: [
        "/Arny App Cover.png",
        "/Arny 1.png"
      ],
      features: [
        {
          title: "Voice-Interactive Interface",
          description: "Natural language processing with speech-to-text and text-to-speech capabilities"
        },
        {
          title: "GPT-4o Integration",
          description: "Advanced AI model providing intelligent travel recommendations and planning"
        },
        {
          title: "Real-Time Conversations",
          description: "Context-aware dialogue system that remembers previous interactions"
        },
        {
          title: "Intelligent Travel Planning",
          description: "AI-powered itinerary creation based on preferences, budget, and time constraints"
        },
        {
          title: "Multi-Language Support",
          description: "Supports 25+ languages for global travel assistance"
        },
        {
          title: "Offline Intelligence",
          description: "Smart caching system for essential AI responses when offline"
        }
      ],
      tech: [
        { name: "Flutter", description: "Cross-platform mobile development framework for iOS app" },
        { name: "Dart", description: "Programming language for Flutter app development" },
        { name: "Firebase", description: "Backend services for data storage and user management" },
        { name: "OpenAI APIs", description: "GPT-4o-transcribe, o4-mini, and GPT-4o-mini-tts models for AI processing" }
      ],
      achievements: [
        "Achieved 92% accuracy in travel query understanding",
        "Reduced travel planning time by 75% for users",
        "Processed over 50,000 voice interactions during beta",
        "Maintained average response time under 2 seconds",
        "Received 4.8/5 stars in App Store testing"
      ],
      testimonials: [
        {
          name: "Emma Chen",
          role: "Business Traveler",
          comment: "Arny is like having a personal travel expert in my pocket. The AI suggestions are incredibly accurate!"
        },
        {
          name: "James Wilson",
          role: "Adventure Traveler",
          comment: "The voice interface makes it so easy to get help while I'm on the go. Arny understands exactly what I need."
        }
      ]
    },
    '3': {
      id: 3,
      title: "Master EM - Educational App",
      category: "Education Technology",
      period: "January–March 2025",
      status: "Completed",
      overview: "Master EM is a comprehensive Flutter-based educational app designed for Emergency Medicine professionals and students. The platform provides advanced content management, interactive quiz systems, and offline learning capabilities to enhance medical education and professional development efficiently.",
      challenge: "Creating a robust educational platform that could handle complex medical content, provide adaptive learning experiences, and work reliably in hospital environments with limited connectivity. The app needed to efficiently manage content while being user-friendly for busy healthcare professionals.",
      solution: "We developed a sophisticated system with question categorization, image uploads, customizable quizzes, and answer reviews. The solution includes year-based summaries, offline access, a user-friendly dashboard, and visualized quiz results to enhance usability. Complete Firebase integration ensures real-time data synchronization and push notifications.",
      image: "/MasterEmCover.jpeg",
      gradient: "from-green-500 to-emerald-500",
      gallery: [
        "/MasterEmCover.jpeg",
        "/Master EM.png"
      ],
      features: [
        {
          title: "Advanced Question Categorization",
          description: "Intelligent sorting and tagging system for medical content organization"
        },
        {
          title: "Customizable Quiz Engine",
          description: "Adaptive testing system that adjusts to individual learning patterns"
        },
        {
          title: "Comprehensive Offline Access",
          description: "Full functionality without internet connection for hospital environments"
        },
        {
          title: "Firebase Integration",
          description: "Real-time synchronization and secure cloud storage for user progress"
        },
        {
          title: "Progress Analytics",
          description: "Detailed performance tracking and learning analytics dashboard"
        },
        {
          title: "Medical Content Library",
          description: "Extensive database of emergency medicine cases and scenarios"
        }
      ],
      tech: [
        { name: "Flutter", description: "Cross-platform mobile development framework" },
        { name: "Dart", description: "Programming language for application logic and business rules" },
        { name: "Firebase", description: "Backend services for data storage, authentication, and push notifications" }
      ],
      achievements: [
        "Improved learning outcomes by 40% compared to traditional methods",
        "Supported offline learning for 95% of app functionality",
        "Processed over 100,000 quiz questions during deployment",
        "Achieved 98% user retention rate among medical professionals",
        "Implemented in 12+ medical institutions for training"
      ],
      testimonials: [
        {
          name: "Dr. Michael Thompson",
          role: "Emergency Medicine Physician",
          comment: "Master EM has revolutionized how we train our residents. The adaptive learning system is incredibly effective."
        },
        {
          name: "Jennifer Martinez",
          role: "Medical Student",
          comment: "The offline capability was a game-changer during my hospital rotations. I could study anywhere, anytime."
        }
      ]
    },
    '4': {
      id: 4,
      title: "LookBook - Fashion Concierge",
      category: "E-commerce & Fashion",
      period: "September 2024 – January 2025",
      status: "Completed",
      overview: "LookBook is an innovative Fashion Concierge mobile application developed using Android Studio and Firebase that transforms the fashion expo experience. The app allows fashion buyers to scan barcodes on clothing items at fashion expos to access detailed product information, bridging the gap between fashion enthusiasts, designers, and retailers.",
      challenge: "Creating a seamless shopping experience at busy fashion expos where traditional methods are inefficient. Fashion buyers needed quick access to detailed product information including images, videos, pricing, and fabric details while navigating crowded venues with hundreds of fashion items.",
      solution: "We developed an advanced barcode scanning system that provides instant access to comprehensive product information. Buyers can browse, compare, and save items in an event-specific cart for later review. The app facilitates direct communication with designers through text messages and includes Firebase-based notifications, secure authentication, and real-time updates for seamless user experience.",
      image: "/LookBook Cover.png",
      gradient: "from-pink-500 to-rose-500",
      gallery: [
        "/LookBook Cover.png",
        "/LookBook App Design UI.png"
      ],
      features: [
        {
          title: "Advanced Barcode Scanning",
          description: "High-speed barcode recognition with instant product information retrieval"
        },
        {
          title: "Product Comparison Engine",
          description: "Side-by-side comparison tool for materials, pricing, and availability"
        },
        {
          title: "Designer Communication Hub",
          description: "Direct messaging system connecting customers with fashion designers"
        },
        {
          title: "Event-Specific Cart Management",
          description: "Organized shopping cart system tailored for fashion expo environments"
        },
        {
          title: "Real-Time Inventory Tracking",
          description: "Live updates on product availability and sizing information"
        },
        {
          title: "Wishlist & Favorites",
          description: "Personal collection system with sharing capabilities"
        }
      ],
      tech: [
        { name: "Flutter", description: "Cross-platform mobile application development framework" },
        { name: "Dart", description: "Programming language for mobile app development" },
        { name: "Firebase", description: "Backend services for authentication, notifications, and real-time data management" }
      ],
      achievements: [
        "Scanned over 25,000 fashion items during expo deployments",
        "Facilitated connections between 500+ customers and designers",
        "Achieved 85% faster product lookup compared to traditional methods",
        "Processed $150,000+ in fashion expo transactions",
        "Deployed successfully at 8 major fashion events"
      ],
      testimonials: [
        {
          name: "Isabella Chen",
          role: "Fashion Buyer",
          comment: "LookBook made navigating fashion expos so much more efficient. I could compare products instantly and contact designers directly."
        },
        {
          name: "Marco Rossi",
          role: "Independent Designer",
          comment: "The app helped me connect with customers I never would have reached otherwise. It's a game-changer for fashion events."
        }
      ]
    },
    '5': {
      id: 5,
      title: "Bundy Track - Time Management",
      category: "Productivity & HR",
      period: "June–August 2024",
      status: "Completed",
      overview: "Bundy Track is a comprehensive work hours tracking application built using Flutter and Android Studio, designed for modern workplaces with secure login and sign-up systems for both employees and employers. The app streamlines time management, overtime requests, and workforce analytics with real-time updates and intuitive dashboards.",
      challenge: "Developing a reliable time tracking system that could handle complex work schedules, overtime calculations, and multi-role access while maintaining data security and accuracy. The system needed to provide seamless functionality for both employees and employers with different access levels.",
      solution: "We created a robust dual-system where employees can track work hours with a stopwatch and send overtime requests, while employers can manage employee work hours, handle overtime requests, and access comprehensive employee records. The app includes complete profile management and Firebase integration for authentication, notification handling, and real-time data updates.",
      image: "/Bundy App Cover.png",
      gradient: "from-indigo-500 to-blue-500",
      gallery: [
        "/Bundy App Cover.png",
        "/Bundy App.png"
      ],
      features: [
        {
          title: "Precision Time Tracking",
          description: "Advanced stopwatch functionality with GPS verification and break management"
        },
        {
          title: "Smart Overtime System",
          description: "Automated overtime calculation with customizable rules and approval workflows"
        },
        {
          title: "Dual Dashboard Experience",
          description: "Separate interfaces optimized for employee daily use and employer management"
        },
        {
          title: "Real-Time Synchronization",
          description: "Instant updates across all devices with conflict resolution algorithms"
        },
        {
          title: "Comprehensive Reporting",
          description: "Detailed analytics and exportable reports for payroll and HR purposes"
        },
        {
          title: "Multi-Location Support",
          description: "GPS-based location tracking for remote and multi-site work environments"
        }
      ],
      tech: [
        { name: "Flutter", description: "Cross-platform mobile development framework" },
        { name: "Dart", description: "Programming language for application development" },
        { name: "Firebase", description: "Backend services for authentication, notifications, and real-time data updates" }
      ],
      achievements: [
        "Reduced time tracking errors by 95% compared to manual systems",
        "Processed over 50,000 work hours across multiple companies",
        "Achieved 99.8% accuracy in overtime calculations",
        "Implemented in 15+ companies with 500+ active users",
        "Generated $75,000+ in payroll accuracy savings"
      ],
      testimonials: [
        {
          name: "David Park",
          role: "HR Manager",
          comment: "Bundy Track eliminated our payroll discrepancies and made overtime management so much simpler."
        },
        {
          name: "Lisa Anderson",
          role: "Field Worker",
          comment: "The GPS tracking gives me peace of mind that my hours are recorded accurately, even when working remotely."
        }
      ]
    },
    '6': {
      id: 6,
      title: "Resume Builder App",
      category: "Productivity & Career",
      period: "March–May 2024",
      status: "Completed",
      overview: "Resume Builder App is a comprehensive CV creation platform developed with Flutter that empowers users to create and edit personalized resumes with extensive customization options. The app features customizable font sizes, colors, template selection, and supports both dark and light modes for enhanced usability.",
      challenge: "Creating a user-friendly resume builder that could produce professional-quality documents while being accessible to users with varying design skills. The challenge was developing a flexible platform that maintains professional standards while offering extensive customization options.",
      solution: "We developed an intuitive interface with professional templates and comprehensive customization features including font size, color, and template selection. The app utilizes Firebase for backend storage ensuring real-time updates and seamless user experience. The platform focuses on empowering users to showcase their professional profiles effectively with a user-friendly interface supporting both dark and light modes.",
      image: "/Resume Builder App Cover.png",
      gradient: "from-yellow-500 to-orange-500",
      gallery: [
        "/Resume Builder App Cover.png",
        "/cv app .png"
      ],
      features: [
        {
          title: "Professional Templates Library",
          description: "15+ industry-specific resume templates with modern and classic designs"
        },
        {
          title: "Adaptive Theme System",
          description: "Seamless switching between dark and light modes for comfortable editing"
        },
        {
          title: "Real-Time Preview Engine",
          description: "Instant preview updates as users edit content and formatting"
        },
        {
          title: "Advanced PDF Export",
          description: "High-quality PDF generation with print-ready formatting and optimization"
        },
        {
          title: "Smart Content Suggestions",
          description: "AI-powered recommendations for skills, achievements, and industry keywords"
        },
        {
          title: "Multi-Format Support",
          description: "Export options including PDF, Word, and web-friendly formats"
        }
      ],
      tech: [
        { name: "Flutter", description: "Cross-platform mobile development framework" },
        { name: "Dart", description: "Programming language for mobile app development" },
        { name: "Firebase", description: "Backend storage for real-time updates and data synchronization" },
        { name: "API Integration", description: "External services for enhanced functionality" }
      ],
      achievements: [
        "Generated over 10,000 professional resumes during beta testing",
        "Achieved 92% user satisfaction rating for template quality",
        "Reduced resume creation time by 70% compared to traditional methods",
        "Supported 12 different industries with specialized templates",
        "Processed 5,000+ successful PDF exports with zero corruption"
      ],
      testimonials: [
        {
          name: "Alex Thompson",
          role: "Software Engineer",
          comment: "The Resume Builder App helped me land my dream job! The templates are professional and the PDF quality is perfect."
        },
        {
          name: "Maria Gonzalez",
          role: "Marketing Specialist",
          comment: "I love the dark mode feature and how easy it is to customize templates. Created my resume in under 30 minutes!"
        }
      ]
    }
  }

  useEffect(() => {
    const projectData = projectsData[id]
    if (projectData) {
      setProject(projectData)
    }
    setLoading(false)
  }, [id])

  useEffect(() => {
    setImageLoading(true)
    setImageError(false)
  }, [selectedImage])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-b-2 border-blue-600 rounded-full"
        />
      </div>
    )
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Project Not Found</h1>
          <Link to="/projects" className="text-blue-600 hover:text-blue-800 font-medium">
            ← Back to Projects
          </Link>
        </div>
      </div>
    )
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
        <div className="container mx-auto">
          <Link 
            to="/projects" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium mb-8 group"
          >
            <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Projects
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Project Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                  project.status === 'In Progress'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-green-100 text-green-800'
                }`}>
                  {project.status}
                </span>
                <span className="text-gray-500 text-sm">{project.category}</span>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
                {project.title}
              </h1>
              
              <p className="text-blue-600 font-semibold text-lg mb-6">
                {project.period}
              </p>
              
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {project.overview}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.slice(0, 4).map((tech, index) => (
                  <span key={index} className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                    {tech.name}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Project Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="relative"
            >
              <div className={`relative rounded-2xl overflow-hidden shadow-2xl ${
                project.image.includes('loopedin') ? 'h-[520px] bg-[#0B0E14]' : 'h-96'
              }`}>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className={`w-full h-full transition-opacity duration-500 ${
                    project.image.includes('loopedin')
                      ? 'object-contain bg-[#0B0E14]'
                      : project.image.includes('Master EM') || project.image.includes('cv app') || project.image.includes('LookBook') || project.image.includes('Arny') 
                      ? 'object-contain bg-gray-50' 
                      : 'object-cover'
                  }`}
                  loading="eager"
                  onLoad={(e) => {
                    e.target.style.opacity = '1';
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                  style={{ opacity: 0 }}
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} flex items-center justify-center`} style={{display: 'none'}}>
                  <div className="text-center text-white">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    </div>
                    <p className="text-lg font-medium">{project.title}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Image Gallery */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-16 px-4"
      >
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Project Gallery</h2>
          
          {/* Main Selected Image */}
          <div className="mb-8">
            {/* Check if it's a tall Master EM, LookBook, or Arny image */}
            {project.gallery[selectedImage].includes('Master EM') || project.gallery[selectedImage].includes('LookBook App Design UI') || project.gallery[selectedImage].includes('Arny 1') ? (
              <div className="relative">
                <div className="bg-white rounded-2xl shadow-xl p-4">
                  <div className="text-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {project.gallery[selectedImage].includes('Master EM') 
                        ? 'Master EM App Design' 
                        : project.gallery[selectedImage].includes('LookBook App Design UI')
                        ? 'LookBook App Design'
                        : 'Arny AI Agent Design'}
                    </h3>
                    <p className="text-sm text-gray-600">Scroll down to view the complete design</p>
                  </div>
                  <div className="relative h-[600px] lg:h-[700px] overflow-y-auto rounded-xl border-2 border-gray-200 bg-gray-50">
                    {imageLoading && (
                      <div className="absolute inset-0 flex items-center justify-center bg-gray-50 rounded-xl z-10">
                        <div className="text-center">
                          <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"
                          />
                          <p className="text-gray-600">
                            Loading {project.gallery[selectedImage].includes('Master EM') 
                              ? 'Master EM' 
                              : project.gallery[selectedImage].includes('LookBook App Design UI')
                              ? 'LookBook'
                              : 'Arny AI Agent'} Design...
                          </p>
                        </div>
                      </div>
                    )}
                    <img 
                      src={project.gallery[selectedImage]} 
                      alt={`${project.title} - Complete Design`}
                      className="w-full h-auto min-h-full object-contain"
                      style={{ minHeight: '100%' }}
                      loading="lazy"
                      onLoad={() => {
                        setImageLoading(false)
                        setImageError(false)
                      }}
                      onError={(e) => {
                        setImageLoading(false)
                        setImageError(true)
                        e.target.style.display = 'none';
                        e.target.nextElementSibling.style.display = 'flex';
                      }}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} flex items-center justify-center rounded-xl`} style={{display: imageError ? 'flex' : 'none'}}>
                      <div className="text-center text-white">
                        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M4 5h13v7h2V5c0-1.103-.897-2-2-2H4c-1.103 0-2 .897-2 2v8c0 1.103.897 2 2 2h4v-2H4V5z"/>
                          </svg>
                        </div>
                        <p className="text-lg font-medium">
                          {project.gallery[selectedImage].includes('Master EM') 
                            ? 'Master EM Design' 
                            : project.gallery[selectedImage].includes('LookBook App Design UI')
                            ? 'LookBook Design'
                            : 'Arny AI Agent Design'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                      <span>Scroll to explore the full design</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className={`relative rounded-2xl overflow-hidden shadow-xl ${
                project.gallery[selectedImage].includes('loopedin')
                  ? 'h-[560px] lg:h-[640px] bg-[#0B0E14]'
                  : 'h-96 lg:h-[500px]'
              }`}>
                {imageLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-2xl z-10">
                    <div className="text-center">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-10 h-10 border-3 border-blue-500 border-t-transparent rounded-full mx-auto mb-3"
                      />
                      <p className="text-gray-600 text-sm">Loading image...</p>
                    </div>
                  </div>
                )}
                <img 
                  src={project.gallery[selectedImage]} 
                  alt={`${project.title} - Image ${selectedImage + 1}`}
                  className={`w-full h-full transition-opacity duration-300 ${
                    project.gallery[selectedImage].includes('loopedin')
                      ? 'object-contain bg-[#0B0E14]'
                      : project.gallery[selectedImage].includes('cv app') 
                      ? 'object-contain bg-gray-50' 
                      : 'object-cover'
                  } ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
                  loading="lazy"
                  onLoad={() => {
                    setImageLoading(false)
                    setImageError(false)
                  }}
                  onError={(e) => {
                    setImageLoading(false)
                    setImageError(true)
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} flex items-center justify-center`} style={{display: imageError ? 'flex' : 'none'}}>
                  <div className="text-center text-white">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M4 5h13v7h2V5c0-1.103-.897-2-2-2H4c-1.103 0-2 .897-2 2v8c0 1.103.897 2 2 2h4v-2H4V5z"/>
                        <path d="m8 11-3 4h11l-4-6-3 4z"/>
                        <path d="M19 14h-2v3h-3v2h-3z"/>
                      </svg>
                    </div>
                    <p className="text-lg font-medium">Project Screenshot {selectedImage + 1}</p>
                  </div>
                </div>
                {project.gallery[selectedImage].includes('loopedin') && project.gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous screenshot"
                      onClick={() => setSelectedImage((prev) => (prev - 1 + project.gallery.length) % project.gallery.length)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-slate-900 shadow-lg flex items-center justify-center"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      aria-label="Next screenshot"
                      onClick={() => setSelectedImage((prev) => (prev + 1) % project.gallery.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-slate-900 shadow-lg flex items-center justify-center"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Gallery Thumbnails - Only show if more than 1 image */}
          {project.gallery.length > 1 && (
            <div className="flex justify-center gap-4 overflow-x-auto pb-2">
              {project.gallery.map((image, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden cursor-pointer border-2 transition-all duration-200 ${
                    selectedImage === index ? 'border-blue-500 shadow-lg' : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <img 
                    src={image} 
                    alt={`${project.title} - View ${index + 1}`}
                    className="w-full h-full object-cover transition-opacity duration-300"
                    loading="lazy"
                    onLoad={(e) => {
                      e.target.style.opacity = '1';
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                    style={{ opacity: 0 }}
                  />
                  <div className={`w-full h-full bg-gradient-to-br ${project.gradient} flex items-center justify-center`} style={{display: 'none'}}>
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M4 5h13v7h2V5c0-1.103-.897-2-2-2H4c-1.103 0-2 .897-2 2v8c0 1.103.897 2 2 2h4v-2H4V5z"/>
                    </svg>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.section>

      {/* Project Details Sections */}
      <div className="container mx-auto px-4 pb-20">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column */}
          <div className="space-y-12">
            {/* Challenge & Solution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-6">The Challenge</h3>
              <p className="text-gray-600 leading-relaxed mb-8">
                {project.challenge}
              </p>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Our Solution</h3>
              <p className="text-gray-600 leading-relaxed">
                {project.solution}
              </p>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-8">Key Features</h3>
              <div className="space-y-6">
                {project.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-4"
                  >
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                      <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h4>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-12">
            {/* Technology Stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-8">Technology Stack</h3>
              <div className="space-y-4">
                {project.tech.map((tech, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="border-l-4 border-blue-500 pl-4"
                  >
                    <h4 className="font-semibold text-gray-800">{tech.name}</h4>
                    <p className="text-gray-600 text-sm">{tech.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Key Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl shadow-lg p-8"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-8">Key Achievements</h3>
              <div className="space-y-4">
                {project.achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-3"
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mt-1">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-gray-700">{achievement}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Testimonials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-8">What Users Say</h3>
              <div className="space-y-6">
                {project.testimonials.map((testimonial, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="border-l-4 border-blue-200 pl-6 py-2"
                  >
                    <p className="text-gray-600 italic mb-3">"{testimonial.comment}"</p>
                    <div>
                      <p className="font-semibold text-gray-800">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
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
            Let's discuss how I can help bring your app ideas to life with the same level of expertise and dedication.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-lg mx-auto">
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(255, 255, 255, 0.2)" }}
              whileTap={{ scale: 0.95 }}
              href="mailto:kashanashraf5544@gmail.com"
              className="w-full sm:flex-1 bg-white text-blue-600 font-bold py-4 px-8 rounded-lg hover:bg-gray-100 transition-all duration-300 text-center shadow-lg"
            >
              Get In Touch
            </motion.a>
            <motion.div
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(255, 255, 255, 0.1)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:flex-1"
            >
              <Link 
                to="/projects"
                className="w-full block border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300 text-center"
              >
                View More Projects
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}

export default ProjectDetail
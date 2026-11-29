import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ShowcaseCarousel from '../components/ShowcaseCarousel'
import LoopedInCarousel from '../components/LoopedInCarousel'

function Home() {
    const [projects, setProjects] = useState([])
    const [loading, setLoading] = useState(true)
    
    // CV Download Function
    const downloadCV = () => {
        const cvPath = '/Kashan Ashraf CV .pdf'
        const link = document.createElement('a')
        link.href = cvPath
        link.download = 'Kashan_Ashraf_CV.pdf'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }
    
    useEffect(() => {
        // Simulate loading featured projects
        setTimeout(() => {
            const featuredProjects = [
                {
                    id: 7,
                    title: "LoopedIn - Social & Events Platform",
                    description: "Location-based social networking and event discovery with real-time chat, Stripe ticketing, short-form video, and Google Maps proximity features.",
                    tech: "Flutter, BLoC, Socket.IO, Stripe, Firebase",
                    period: "November 2025 – Present",
                    image: "/assets/loopedin/loopedin_8.png",
                    gradient: "from-fuchsia-500 to-cyan-500"
                },
                {
                    id: 1,
                    title: "Global Connect - Social Networking App",
                    description: "A cross-platform mobile application connecting travelers worldwide through location-based networking and cultural exchange.",
                    tech: "Flutter, Firebase, API",
                    period: "June–November 2025",
                    image: "/Global Connect Cover.png",
                    gradient: "from-blue-500 to-cyan-500"
                },
                {
                    id: 2,
                    title: "Arny - AI Agent",
                    description: "AI-powered travel assistant iOS app with speech-to-text, intelligent processing, and voice interaction capabilities.",
                    tech: "Flutter, OpenAI APIs, GPT-4",
                    period: "March–June 2025",
                    image: "/Arny App Cover.png",
                    gradient: "from-purple-500 to-pink-500"
                }
            ]
            setProjects(featuredProjects)
            setLoading(false)
        }, 600)
    }, [])

    return (
        <div className="min-h-screen">
            <style jsx>{`
                @keyframes gradientShift {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
            `}</style>
            {/* Hero Section */}
            <motion.section 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-gray-900 py-16 px-4 flex items-center"
            >
                <div className="container mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Section - Text Content */}
                        <motion.div 
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="space-y-6"
                        >
                            {/* Main Heading */}
                            <motion.h1 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4, duration: 0.8 }}
                                className="text-5xl lg:text-6xl font-bold leading-tight"
                            >
                                <span className="text-gray-300">Hi, I'm</span>{' '}
                                <span className="text-white">Kashan</span>{' '}
                                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                                    Ashraf
                                </span>
                            </motion.h1>

                            {/* Subtitle */}
                            <motion.h2 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6, duration: 0.8 }}
                                className="text-2xl lg:text-3xl font-semibold"
                            >
                                <span className="text-blue-400">Senior Flutter Developer</span>
                            </motion.h2>

                            {/* Description */}
                            <motion.p 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8, duration: 0.8 }}
                                className="text-base lg:text-lg text-gray-300 leading-relaxed max-w-2xl"
                            >
                                Senior Flutter developer with 4 years of experience building and releasing 
                                production apps for Android and iOS. My work covers Clean Architecture with BLoC, 
                                Provider and GetX, REST API integration, secure authentication, and device features 
                                like Bluetooth, location and push notifications. I have built offline access using 
                                SQLite3, live data sync with Firebase and Socket.IO, and AI features using OpenAI 
                                speech and text models. I currently lead a Flutter team, and nine of my apps are 
                                live on the App Store and Google Play.
                            </motion.p>

                            {/* Quick Highlights */}
                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.9, duration: 0.8 }}
                                className="flex flex-wrap gap-3 pt-1"
                            >
                                <span className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-blue-500/15 text-blue-300 border border-blue-400/25">
                                    4 Years Production Experience
                                </span>
                                <span className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-purple-500/15 text-purple-300 border border-purple-400/25">
                                    9 Live Apps (App Store &amp; Google Play)
                                </span>
                                <span className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-cyan-500/15 text-cyan-300 border border-cyan-400/25">
                                    Flutter Team Lead
                                </span>
                            </motion.div>

                            {/* Buttons */}
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.0, duration: 0.8 }}
                                className="flex flex-col sm:flex-row gap-4 pt-4"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(59, 130, 246, 0.4)" }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Link 
                                        to="/projects"
                                        className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg text-center w-full sm:w-auto"
                                    >
                                        View Projects
                                    </Link>
                                </motion.div>
                                <motion.button 
                                    onClick={downloadCV}
                                    whileHover={{ 
                                        scale: 1.05, 
                                        boxShadow: "0 0 30px rgba(139, 92, 246, 0.4), 0 0 60px rgba(59, 130, 246, 0.2)",
                                        background: "linear-gradient(45deg, #8B5CF6, #3B82F6, #06B6D4)"
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                    className="relative overflow-hidden bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-white font-bold py-3 px-8 rounded-lg transition-all duration-500 w-full sm:w-auto shadow-lg hover:shadow-2xl"
                                    style={{
                                        backgroundSize: '200% 200%',
                                        animation: 'gradientShift 3s ease infinite'
                                    }}
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                        Download CV
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
                                </motion.button>
                            </motion.div>

                            {/* Contact Info */}
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.2, duration: 0.8 }}
                                className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8"
                            >
                                {/* Email */}
                                <a 
                                    href="mailto:kashanashraf5544@gmail.com" 
                                    className="flex items-center text-gray-300 hover:text-blue-400 transition-colors duration-300 group"
                                >
                                    <div className="w-5 h-5 mr-3 flex-shrink-0">
                                        <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                                        </svg>
                                    </div>
                                    <span className="text-sm">kashanashraf5544@gmail.com</span>
                                </a>

                                {/* Phone */}
                                <div className="flex items-center text-gray-300">
                                    <div className="w-5 h-5 mr-3 flex-shrink-0">
                                        <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                                        </svg>
                                    </div>
                                    <span className="text-sm">+92 305 4294420</span>
                                </div>

                                {/* GitHub */}
                                <a 
                                    href="https://github.com/Kashannn" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-center text-gray-300 hover:text-blue-400 transition-colors duration-300"
                                >
                                    <div className="w-5 h-5 mr-3 flex-shrink-0">
                                        <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd"/>
                                        </svg>
                                    </div>
                                    <span className="text-sm">GitHub</span>
                                </a>

                                {/* LinkedIn */}
                                <a 
                                    href="https://www.linkedin.com/in/kashan-ashraf-083233233/" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-center text-gray-300 hover:text-blue-400 transition-colors duration-300"
                                >
                                    <div className="w-5 h-5 mr-3 flex-shrink-0 bg-[#0A66C2] rounded-sm p-1">
                                        <svg className="w-full h-full" fill="white" viewBox="0 0 24 24">
                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                        </svg>
                                    </div>
                                    <span className="text-sm">LinkedIn</span>
                                </a>
                            </motion.div>
                        </motion.div>

                        {/* Right Section - Profile Image */}
                        <motion.div 
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="flex justify-center lg:justify-end pr-8 lg:pr-12"
                        >
                            <div className="relative">
                                {/* Main Profile Image */}
                                <motion.div 
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.3 }}
                                    className="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl ring-4 ring-blue-500/20 relative bg-gradient-to-br from-blue-500 to-purple-600"
                                >
                                    <img 
                                        src="/profile.png" 
                                        alt="Kashan Ashraf" 
                                        className="w-full h-full object-cover"
                                        style={{
                                            objectPosition: 'center 18%',
                                            transition: 'opacity 0.3s ease-in-out'
                                        }}
                                        onLoad={(e) => {
                                            e.target.style.opacity = '1';
                                            if (e.target.nextElementSibling) {
                                                e.target.nextElementSibling.style.display = 'none';
                                            }
                                        }}
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            if (e.target.nextElementSibling) {
                                                e.target.nextElementSibling.style.display = 'flex';
                                            }
                                        }}
                                    />
                                    <div 
                                        className="absolute inset-0 w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center"
                                        style={{ display: 'none' }}
                                    >
                                        <span className="text-white text-5xl lg:text-6xl font-bold">KA</span>
                                    </div>
                                </motion.div>

                                {/* Flutter Expert Badge */}
                                <motion.div 
                                    initial={{ opacity: 0, scale: 10 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 1.0, duration: 0.5 }}
                                    className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg"
                                >
                                    4+ Years Exp
                                </motion.div>

                                {/* Decorative Elements */}
                                <motion.div 
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    className="absolute -inset-4 rounded-full border border-blue-500/20"
                                />
                                <motion.div 
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                    className="absolute -inset-8 rounded-full border border-purple-500/10"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* Quick stats */}
            <section className="py-10 px-4 bg-slate-950 border-y border-white/5">
                <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    {[
                        { value: '4+', label: 'Years Experience' },
                        { value: '10+', label: 'Apps Delivered' },
                        { value: 'iOS & Android', label: 'Cross-Platform' },
                        { value: 'Open', label: 'For New Projects' },
                    ].map((stat) => (
                        <div key={stat.label}>
                            <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
                            <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* LoopedIn product screens — swipe */}
            <LoopedInCarousel />

            {/* UI Showcase Swipe Carousel */}
            <ShowcaseCarousel />

            {/* Skills Section */}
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
                        Technical Skills
                    </motion.h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                title: "Languages",
                                skills: "Dart, Flutter, Java, C++",
                                icon: (
                                    <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                                    </svg>
                                ),
                                color: "bg-blue-100"
                            },
                            {
                                title: "Databases",
                                skills: "MongoDB, MySQL, SQLite3",
                                icon: (
                                    <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                                    </svg>
                                ),
                                color: "bg-green-100"
                            },
                            {
                                title: "State & Architecture",
                                skills: "BLoC, GetX, Provider, MVVM, Clean Arch",
                                icon: (
                                    <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                                    </svg>
                                ),
                                color: "bg-purple-100"
                            },
                            {
                                title: "Specialties",
                                skills: "Stripe, Socket.IO, Maps, AI, Firebase",
                                icon: (
                                    <svg className="w-8 h-8 text-yellow-600" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                    </svg>
                                ),
                                color: "bg-yellow-100"
                            }
                        ].map((skill, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -5 }}
                                className="bg-gray-50 rounded-lg shadow-md p-6 text-center hover:shadow-lg transition duration-300"
                            >
                                <div className={`w-16 h-16 ${skill.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                                    {skill.icon}
                                </div>
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">{skill.title}</h3>
                                <p className="text-gray-600 text-sm">{skill.skills}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* Experience Highlight */}
            <motion.section 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="py-16 px-4"
            >
                <div className="container mx-auto space-y-6">
                    <motion.div 
                        whileHover={{ scale: 1.02 }}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center"
                    >
                        <p className="text-sm uppercase tracking-widest opacity-80 mb-2">Experience</p>
                        <h2 className="text-3xl font-bold mb-4">Flutter Developer @ Terabit IT</h2>
                        <p className="text-xl mb-6">January 2024 – December 2025 · Rawalpindi</p>
                        <p className="text-lg opacity-90 max-w-3xl mx-auto">
                            Designed and shipped high-performance Flutter apps with Firebase and Laravel backends — 
                            task management, quizzes, retail systems, and polished client-facing products.
                        </p>
                    </motion.div>
                    <motion.div 
                        whileHover={{ scale: 1.01 }}
                        className="bg-white border border-slate-200 rounded-xl p-8 text-center shadow-md"
                    >
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">Freelance & Product Work</h3>
                        <p className="text-blue-600 font-medium mb-4">January 2024 – Present</p>
                        <p className="text-gray-600 max-w-3xl mx-auto mb-6">
                            Building end-to-end Flutter products for clients — travel, social, e-commerce, AI assistants, 
                            payments, and maps. Currently leading LoopedIn with real-time chat, Stripe, and location features.
                        </p>
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-lg transition"
                        >
                            Available for hire — Let&apos;s talk
                        </Link>
                    </motion.div>
                </div>
            </motion.section>

            {/* Featured Projects Section */}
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
                        Featured Projects
                    </motion.h2>
                    {loading ? (
                        <div className="flex justify-center">
                            <motion.div 
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="w-12 h-12 border-b-2 border-blue-600 rounded-full"
                            ></motion.div>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {projects.map((project, index) => (
                                <motion.div 
                                    key={project.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1, duration: 0.6 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -10 }}
                                    className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                                >
                                    {/* Project Image/Cover */}
                                    <div className="relative h-48 overflow-hidden">
                                        <img 
                                            src={project.image} 
                                            alt={project.title}
                                            className={`w-full h-full group-hover:scale-105 transition-transform duration-300 ${
                                                project.image.includes('loopedin')
                                                    ? 'object-cover object-top'
                                                    : 'object-cover'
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
                                                <p className="text-sm font-medium">{project.title.split(' - ')[0]}</p>
                                            </div>
                                        </div>
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                                    </div>

                                    {/* Project Content */}
                                    <div className="p-6">
                                        <h3 className="text-lg font-bold text-gray-800 leading-tight mb-2 group-hover:text-blue-600 transition-colors duration-300">
                                            {project.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                                            {project.description}
                                        </p>
                                        
                                        {/* Tech Stack */}
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {project.tech.split(', ').map((tech, techIndex) => (
                                                <span key={techIndex} className="bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 text-xs px-3 py-1 rounded-full border border-blue-100">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                        
                                        {/* Footer */}
                                        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                                            <span className="text-xs text-gray-500 font-medium">{project.period}</span>
                                            <motion.div
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <Link 
                                                    to={`/project/${project.id}`}
                                                    className="text-blue-600 hover:text-blue-800 font-semibold text-sm flex items-center gap-1"
                                                >
                                                    View Details 
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                    </svg>
                                                </Link>
                                            </motion.div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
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
                                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 inline-block"
                            >
                                View All Projects
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </motion.section>
        </div>
    )
}

export default Home
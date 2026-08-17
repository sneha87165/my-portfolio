import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye, Sparkles, Filter, Code2, Monitor, Layers } from 'lucide-react';
import { GithubIcon } from './CustomIcons';
import ProjectModal from './ProjectModal';

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 'nest-heaven',
      title: 'NestHeaven',
      subtitle: 'Comprehensive Accommodation & Property Listing Platform',
      category: 'MERN Stack',
      tags: ['React.js', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'RESTful API'],
      image: '/assets/nest-heaven.jpg',
      githubUrl: 'https://github.com/sneharajput/nest-heaven',
      liveUrl: 'https://nest-heaven.vercel.app',
      shortDescription: 'A full-stack property listing platform with secure user authentication, dynamic routing, and advanced search filters.',
      fullDescription: 'Developed a comprehensive accommodation and property listing platform featuring secure user authentication and dynamic routing. Implemented robust RESTful APIs to efficiently manage property data, user profiles, and advanced search filters. Designed a responsive, intuitive UI/UX to enhance user engagement and streamline the property discovery process.',
      features: [
        'Secure user authentication and profile management',
        'Dynamic routing for seamless property discovery',
        'RESTful APIs for efficient data handling',
        'Advanced search with multiple filters',
        'Responsive and intuitive user interface'
      ]
    },
    {
      id: 'ai-agent',
      title: 'AI Agent',
      subtitle: 'Intelligent Conversational AI Platform',
      category: 'Full-Stack',
      tags: ['TypeScript', 'React.js', 'Node.js', 'AI', 'Web Sockets'],
      image: '/assets/ai-agent.jpg',
      githubUrl: 'https://github.com/sneharajput/ai-agent',
      liveUrl: 'https://ai-agent-platform.vercel.app',
      shortDescription: 'An intelligent, conversational AI agent with automated task handling and context-aware responses for real-time interactions.',
      fullDescription: 'Engineered an intelligent, conversational AI agent utilizing TypeScript to ensure strong type safety and a scalable architecture. Integrated automated task handling and context-aware responses to deliver seamless, real-time user interactions. Optimized backend data processing pipelines to minimize latency and improve overall system performance.',
      features: [
        'TypeScript for strong type safety and scalability',
        'Automated task handling and context-aware responses',
        'Real-time user interactions via Web Sockets',
        'Optimized backend data processing pipelines',
        'High-performance and low-latency system design'
      ]
    },
    {
      id: 'e-commerce-website',
      title: 'E-Commerce Website',
      subtitle: 'Full-Stack E-Commerce Platform',
      category: 'Full-Stack',
      tags: ['TypeScript', 'React.js', 'Node.js', 'MongoDB', 'E-Commerce'],
      image: '/assets/ecommerce-website.jpg',
      githubUrl: 'https://github.com/sneharajput/ecommerce-website',
      liveUrl: 'https://ecommerce-website.vercel.app',
      shortDescription: 'A full-stack e-commerce platform with a dynamic product catalog, interactive shopping cart, and secure checkout flow.',
      fullDescription: 'Built a full-stack e-commerce platform featuring a dynamic product catalog, interactive shopping cart, and secure checkout flow. Designed scalable database schemas for seamless management of user transactions, inventory, and order history. Leveraged TypeScript across the frontend and backend to reduce runtime errors and significantly improve code maintainability.',
      features: [
        'Dynamic product catalog and interactive shopping cart',
        'Secure checkout and payment processing',
        'Scalable MongoDB schemas for user and order management',
        'Full-stack TypeScript for improved code maintainability',
        'User transaction and inventory management system'
      ]
    },
    {
      id: 'skyline-project',
      title: 'Skyline Project',
      subtitle: 'Responsive Frontend Layout & UI/UX Design',
      category: 'UI/UX Design',
      tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX Design', 'Responsive Design'],
      image: '/assets/skyline-project.jpg',
      githubUrl: 'https://github.com/sneharajput/skyline-project',
      liveUrl: 'https://skyline-project.vercel.app',
      shortDescription: 'A highly responsive and visually appealing frontend layout with a focus on accessibility and user experience.',
      fullDescription: 'Designed and developed a highly responsive frontend layout using semantic HTML and modern CSS styling techniques. Applied core UI/UX design principles to deliver a visually appealing, accessible, and device-agnostic user experience. Incorporated interactive web elements and smooth animations to elevate the overall aesthetic and user journey.',
      features: [
        'Semantic HTML and modern CSS for a responsive layout',
        'Core UI/UX design principles for accessibility',
        'Device-agnostic user experience',
        'Interactive web elements and smooth animations',
        'Visually appealing and user-friendly journey'
      ]
    }
  ];

  const filters = ['All', 'MERN Stack', 'Full-Stack', 'UI/UX Design'];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#05070c]">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-purple/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>02 // FEATURED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
              Crafted with <span className="text-gradient-cyber">Precision & Code</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 glass-panel p-1.5 rounded-2xl border border-cyber-cyan/20">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-cyber-cyan text-black shadow-neon-cyan'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group glass-panel rounded-3xl overflow-hidden border border-cyber-cyan/20 hover:border-cyber-cyan/60 glass-panel-hover flex flex-col justify-between"
            >
              {/* Card Image Container with Laptop Device Mockup frame */}
              <div className="relative overflow-hidden bg-[#07090e] aspect-[16/10]">
                {/* Mockup Top Header Bar */}
                <div className="flex items-center justify-between px-3 py-1.5 bg-[#0f172a] border-b border-slate-800 text-[10px] text-slate-400 font-mono">
                  <div className="flex space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500/70" />
                    <span className="w-2 h-2 rounded-full bg-yellow-500/70" />
                    <span className="w-2 h-2 rounded-full bg-green-500/70" />
                  </div>
                  <span>{project.id}.app</span>
                </div>

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* 3D Glass Overlay on Hover */}
                <div className="absolute inset-0 bg-[#07090e]/85 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 space-y-4">
                  <span className="px-3 py-1 rounded-full bg-cyber-purple/80 text-white text-xs font-mono font-bold shadow-neon-purple">
                    {project.category}
                  </span>

                  <p className="text-xs text-slate-300 text-center line-clamp-3">
                    {project.shortDescription}
                  </p>

                  <div className="flex items-center space-x-3 pt-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-slate-800 text-white hover:bg-cyber-purple transition-colors shadow-sm"
                      title="GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-cyber-cyan text-black hover:bg-cyber-emerald transition-colors shadow-neon-cyan"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-3 py-2 rounded-xl bg-slate-700/80 text-xs font-bold text-white hover:bg-slate-600 transition-colors flex items-center space-x-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Card Bottom Details */}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-xl font-bold text-white group-hover:text-cyber-cyan transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-xs font-mono text-slate-400 line-clamp-2">
                    {project.subtitle}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="px-2 py-0.5 rounded-md bg-cyber-cyan/10 text-[10px] font-mono text-cyber-cyan">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Project Modal Deep Dive */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

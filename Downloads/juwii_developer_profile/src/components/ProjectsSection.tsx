import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { TiltCard } from './TiltCard';

const projects = [
  {
    emoji: '🍔',
    title: 'Best Kasi Kota App',
    description: 'The Fast Food Ordering System is a web-based platform for a single-owner restaurant, allowing customers to place and track orders online while the admin manages stock, receives order alerts, and monitors operations.',
    tech: 'TypeScript'
  },
  {
    emoji: '🛒',
    title: 'South Africa Market',
    description: 'South Africa Market is a simple, all-in-one platform connecting buyers and sellers nationwide. Entrepreneurs, shops, and individuals can list products or services, while customers browse, filter by location, and make purchases seamlessly.',
    tech: 'TypeScript'
  },
  {
    emoji: '💄',
    title: 'Your Look Beauty Platform',
    description: 'Your Look is an all-in-one beauty and wellness app that connects customers with trusted service providers for hair, nails, skincare, and makeup. It offers easy booking, product shopping, and loyalty programs.',
    tech: 'TypeScript'
  },
  {
    emoji: '🐛',
    title: 'Bug Tracking System',
    description: 'A system developed to simplify the process of identifying, reporting, and resolving software bugs in an organized, user-friendly, and collaborative environment.',
    tech: 'Java'
  },
  {
    emoji: '🍽️',
    title: 'Egumeni Eats',
    description: 'Tfokomala Hotel ordering system - a platform for ordering food and managing operations.',
    tech: 'TypeScript'
  },
  {
    emoji: '⚙️',
    title: 'Make It So App',
    description: 'Config files for my GitHub profile.',
    tech: 'Config'
  },
  {
    emoji: '🏨',
    title: 'Wayne Hotel Website',
    description: 'A website for Wayne Hotel.',
    tech: 'HTML'
  },
  {
    emoji: '🎓',
    title: 'My Career Portal App',
    description: 'The UMP career portal app which connects employers, undergraduates, alumni, and graduates.',
    tech: 'Kotlin'
  },
  {
    emoji: '🎫',
    title: 'Event Ticketing App',
    description: 'An app for event ticketing.',
    tech: 'Kotlin'
  }
];

export function ProjectsSection() {
  return (
    <section id="projects" className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl text-white mb-4 text-center">Featured Projects</h2>
          <p className="text-white/70 text-center mb-12 text-lg">
            Innovative solutions built to solve real-world problems
          </p>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <TiltCard
                key={index}
                className="h-full"
                tiltMaxAngle={10}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -8 }}
                  className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all group relative overflow-hidden h-full"
                >
                  {/* 3D Hover Effect Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 transition-all duration-300" />
                  
                  <div className="relative z-10">
                    {/* Emoji Icon */}
                    <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                      {project.emoji}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl text-white mb-3 flex items-start justify-between gap-2">
                      {project.title}
                      <ExternalLink className="w-4 h-4 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
                    </h3>

                    {/* Description */}
                    <p className="text-white/70 mb-4 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Badge */}
                    <div className="inline-block px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300 text-sm">
                      {project.tech}
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ExternalLink, Github } from 'lucide-react';

export const Projects = () => {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A fully functional e-commerce platform with product filtering, shopping cart, and checkout flow.',
      category: 'fullstack',
      tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      liveLink: '#',
      githubLink: '#',
      color: 'from-blue-400 to-blue-600',
    },
    {
      id: 2,
      title: 'Social Media Analytics',
      description: 'Real-time analytics dashboard for tracking social media metrics and engagement.',
      category: 'frontend',
      tags: ['React', 'TypeScript', 'Chart.js', 'Tailwind'],
      liveLink: '#',
      githubLink: '#',
      color: 'from-purple-400 to-purple-600',
    },
    {
      id: 3,
      title: 'Task Management App',
      description: 'Collaborative task management with real-time updates and user authentication.',
      category: 'fullstack',
      tags: ['React', 'Firebase', 'Tailwind CSS'],
      liveLink: '#',
      githubLink: '#',
      color: 'from-green-400 to-green-600',
    },
    {
      id: 4,
      title: 'AI Content Generator',
      description: 'AI-powered content generation tool with customizable templates and export options.',
      category: 'frontend',
      tags: ['React', 'OpenAI', 'TypeScript'],
      liveLink: '#',
      githubLink: '#',
      color: 'from-orange-400 to-orange-600',
    },
    {
      id: 5,
      title: 'Design System',
      description: 'Comprehensive component library and design system for consistent UI across projects.',
      category: 'design',
      tags: ['React', 'Storybook', 'Tailwind CSS'],
      liveLink: '#',
      githubLink: '#',
      color: 'from-pink-400 to-pink-600',
    },
    {
      id: 6,
      title: 'Mobile App (React Native)',
      description: 'Cross-platform mobile application with offline support and push notifications.',
      category: 'mobile',
      tags: ['React Native', 'Expo', 'Firebase'],
      liveLink: '#',
      githubLink: '#',
      color: 'from-cyan-400 to-cyan-600',
    },
  ];

  const categories = ['all', 'frontend', 'fullstack', 'design', 'mobile'];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter((p) => p.category === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.6,
      },
    },
  };

  return (
    <section
      id="projects"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-dark-bg"
      aria-labelledby="projects-title"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.h2
            id="projects-title"
            variants={itemVariants}
            className="section-title"
          >
            Featured Projects
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="section-subtitle"
          >
            A selection of projects I'm proud of, showcasing various technologies and approaches
          </motion.p>

          {/* Filter Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3 mb-12"
            role="tablist"
            aria-label="Project category filter"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-semibold capitalize transition-all duration-200 focus-visible:outline ${
                  filter === cat
                    ? 'bg-primary-600 text-white'
                    : 'bg-slate-200 dark:bg-dark-surface2 text-slate-900 dark:text-dark-text hover:bg-slate-300 dark:hover:bg-slate-600'
                }`}
                role="tab"
                aria-selected={filter === cat}
                aria-controls={`projects-${cat}`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            id={`projects-${filter}`}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                className="card overflow-hidden group hover:scale-105"
              >
                {/* Project Image Placeholder */}
                <div
                  className={`h-48 bg-gradient-to-br ${project.color} relative overflow-hidden`}
                >
                  <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300" />
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-dark-text mb-3">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 dark:text-dark-text_secondary mb-4 text-sm line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-semibold px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    <a
                      href={project.liveLink}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-200 focus-visible:outline font-semibold"
                      aria-label={`Visit live demo of ${project.title}`}
                    >
                      <span>Live</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <a
                      href={project.githubLink}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-200 dark:bg-dark-surface2 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-900 dark:text-dark-text rounded-lg transition-colors duration-200 focus-visible:outline font-semibold"
                      aria-label={`View source code of ${project.title} on GitHub`}
                    >
                      <span>Code</span>
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

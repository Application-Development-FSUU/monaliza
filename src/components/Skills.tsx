import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const Skills = () => {
  const prefersReducedMotion = useReducedMotion();

  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Vue.js'],
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs'],
    },
    {
      title: 'Tools & Platforms',
      skills: ['Git', 'Docker', 'AWS', 'GitHub', 'Figma'],
    },
    {
      title: 'Specializations',
      skills: ['Web Accessibility', 'Performance Optimization', 'Responsive Design', 'UI/UX'],
    },
  ];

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
      id="skills"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-dark-surface"
      aria-labelledby="skills-title"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.h2
            id="skills-title"
            variants={itemVariants}
            className="section-title"
          >
            Skills & Technologies
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="section-subtitle"
          >
            A comprehensive toolkit for building modern, scalable web applications
          </motion.p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                variants={itemVariants}
                className="card p-6"
              >
                <h3 className="text-xl font-bold text-slate-900 dark:text-dark-text mb-4">
                  {category.title}
                </h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li
                      key={skillIndex}
                      className="flex items-start gap-3"
                    >
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900 flex-shrink-0 mt-1">
                        <span className="w-2 h-2 rounded-full bg-primary-600 dark:bg-primary-400" />
                      </span>
                      <span className="text-slate-700 dark:text-dark-text_secondary font-medium">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

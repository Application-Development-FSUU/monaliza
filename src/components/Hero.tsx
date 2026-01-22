import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-dark-bg dark:to-dark-surface"
      aria-labelledby="hero-title"
    >
      <motion.div
        className="max-w-4xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 p-1 overflow-hidden">
            <img 
              src="/profile.jpg" 
              alt="Profile" 
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </motion.div>

        <motion.h1
          id="hero-title"
          variants={itemVariants}
          className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-dark-text mb-6"
        >
          Hi, I'm monaliza
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-slate-600 dark:text-dark-text_secondary mb-8 leading-relaxed"
        >
          I build beautiful, accessible, and performant web experiences that users love.
          Let's create something amazing together.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#projects"
            className="btn-primary flex items-center justify-center gap-2"
          >
            View My Work
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#contact"
            className="btn-ghost"
          >
            Get in Touch
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          className="mt-16"
        >
          <motion.div
            animate={prefersReducedMotion ? {} : { y: [0, 8, 0] }}
            transition={prefersReducedMotion ? {} : { duration: 2, repeat: Infinity }}
            className="flex justify-center"
          >
            <div className="w-6 h-10 border-2 border-primary-600 rounded-full flex items-center justify-center">
              <div className="w-1 h-2 bg-primary-600 rounded-full" />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

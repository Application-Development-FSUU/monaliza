import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const About = () => {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.2,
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
      },
    },
  };

  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-dark-bg"
      aria-labelledby="about-title"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.h2
            id="about-title"
            variants={itemVariants}
            className="section-title"
          >
            About Me
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="section-subtitle"
          >
            Crafting elegant digital experiences with precision and grace.
          </motion.p>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-lg text-slate-700 dark:text-dark-text_secondary leading-relaxed">
                With a refined eye for detail and a deep passion for creation, I specialize in
                designing and developing sophisticated web applications that seamlessly blend
                aesthetic beauty with technical excellence. My work is guided by the principle
                that great design is invisible—it serves the user with elegance.
              </p>

              <p className="text-lg text-slate-700 dark:text-dark-text_secondary leading-relaxed">
                I believe in crafting experiences that transcend mere functionality. Each project
                is an opportunity to create something meaningful—where every pixel, animation, and
                interaction tells a story. My philosophy centers on the delicate balance between
                innovation and timelessness.
              </p>

              <p className="text-lg text-slate-700 dark:text-dark-text_secondary leading-relaxed">
                When not immersed in code, you'll find me exploring the intersection of art and
                technology, studying timeless design principles, or collaborating with fellow
                artisans in the digital realm.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { label: 'Projects Completed', value: '50+' },
                { label: 'Happy Clients', value: '30+' },
                { label: 'Years Experience', value: '5+' },
                { label: 'Code Commits', value: '1000+' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="card p-6 text-center"
                >
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm font-semibold text-slate-600 dark:text-dark-text_secondary">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

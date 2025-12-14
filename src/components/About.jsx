import { motion } from 'framer-motion';
import { TrendingUp, Users, Award, Clock } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: TrendingUp, value: '150+', label: 'Projects Completed', color: 'neon-cyan' },
    { icon: Users, value: '98%', label: 'Success Rate', color: 'mint-green' },
    { icon: Award, value: '24/7', label: 'Support', color: 'soft-purple' },
    { icon: Clock, value: '10+', label: 'Years Experience', color: 'warm-orange' },
  ];

  return (
    <section id="about" className="section-padding relative z-[1]">
      {/* Background removed - using global background system */}

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-elevated rounded-3xl p-8 md:p-12"
          >
            <p className="text-label uppercase tracking-wider text-neon-cyan mb-4">
              About Us
            </p>
            <h2 className="text-heading-1 md:text-display-m mb-6">
              Building Tomorrow's Digital Infrastructure
            </h2>
            <div className="space-y-4 text-body-m text-slate-300">
              <p>
                We are a forward-thinking digital agency specializing in cutting-edge technology solutions. Our team combines deep technical expertise with creative innovation to deliver transformative results for businesses of all sizes.
              </p>
              <p>
                With a focus on AI-driven solutions, scalable architecture, and user-centric design, we help companies navigate the complexities of digital transformation. Our approach is collaborative, data-driven, and results-oriented.
              </p>
              <p>
                From startups to enterprise-level organizations, we've successfully delivered over 150 projects across various industries, maintaining a 98% client satisfaction rate and establishing ourselves as trusted partners in digital innovation.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary mt-8"
            >
              Our Story
            </motion.button>
          </motion.div>

          {/* Right Column - Stats & Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="glass-elevated rounded-2xl p-6 text-center"
                  >
                    <div className="flex justify-center mb-4">
                      <div className="w-12 h-12 rounded-xl glass flex items-center justify-center">
                        <Icon className={`w-6 h-6 ${
                          stat.color === 'neon-cyan' ? 'text-neon-cyan' :
                          stat.color === 'mint-green' ? 'text-mint-green' :
                          stat.color === 'soft-purple' ? 'text-soft-purple' :
                          'text-warm-orange'
                        }`} />
                      </div>
                    </div>
                    <div className="text-3xl font-bold mb-2 gradient-text">{stat.value}</div>
                    <div className="text-caption text-slate-400 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Visual Element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="glass-elevated rounded-3xl p-8 h-64 flex items-center justify-center relative overflow-hidden"
            >
              {/* Abstract 3D Visualization */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="w-32 h-32 border-2 border-neon-cyan rounded-full opacity-30"
                />
                <motion.div
                  animate={{
                    rotate: [360, 0],
                    scale: [1, 0.8, 1],
                  }}
                  transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute w-24 h-24 border-2 border-soft-purple rounded-full opacity-40"
                />
                <motion.div
                  animate={{
                    rotate: [0, -360],
                  }}
                  transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute w-16 h-16 bg-gradient-to-br from-neon-cyan to-soft-purple rounded-full opacity-20 blur-sm"
                />
              </div>
              <div className="relative z-10 text-center">
                <p className="text-body-m text-slate-300">Innovation at Scale</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;


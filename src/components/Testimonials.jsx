import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import AutoScrollCarousel from './AutoScrollCarousel';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Working with this agency transformed our digital presence. Their AI-driven solutions increased our operational efficiency by 200% and positioned us as an industry leader.",
      author: "Sarah Chen",
      title: "CEO",
      company: "TechCorp Industries",
      avatar: "SC",
    },
    {
      quote: "The team's expertise in product development is unmatched. They delivered a scalable solution that perfectly aligned with our business goals and exceeded all expectations.",
      author: "Michael Rodriguez",
      title: "CTO",
      company: "InnovateLabs",
      avatar: "MR",
    },
    {
      quote: "Outstanding results from day one. Their strategic approach to digital transformation helped us streamline processes and achieve measurable growth across all metrics.",
      author: "Emily Johnson",
      title: "VP of Marketing",
      company: "Global Solutions Inc.",
      avatar: "EJ",
    },
    {
      quote: "The level of innovation and attention to detail is remarkable. They don't just build products—they create experiences that drive real business value.",
      author: "David Kim",
      title: "Founder",
      company: "StartupHub",
      avatar: "DK",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const TestimonialCard = ({ testimonial, index }) => (
    <motion.div
      key={index}
      variants={cardVariants}
      whileHover={{ y: -8, scale: 1.02 }}
      className="glass-elevated rounded-3xl p-8 flex flex-col relative h-full min-h-[400px]"
    >
      {/* Quote Icon */}
      <div className="mb-6">
        <div className="w-12 h-12 rounded-xl glass flex items-center justify-center">
          <Quote className="w-6 h-6 text-neon-cyan" />
        </div>
      </div>

      {/* Quote Text */}
      <p className="text-body-m text-slate-300 mb-6 flex-grow leading-relaxed">
        "{testimonial.quote}"
      </p>

      {/* Author Section */}
      <div className="flex items-center gap-4 pt-6 border-t border-slate-700/50">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-neon-cyan to-soft-purple flex items-center justify-center text-white font-bold text-lg">
          {testimonial.avatar}
        </div>
        <div>
          <div className="font-semibold text-body-m mb-1">{testimonial.author}</div>
          <div className="text-body-s text-slate-400">
            {testimonial.title} at {testimonial.company}
          </div>
        </div>
      </div>

      {/* Decorative Quote Mark */}
      <div className="absolute top-8 right-8 text-6xl font-serif text-neon-cyan/10 select-none">
        "
      </div>
    </motion.div>
  );

  return (
    <section id="testimonials" className="section-padding relative z-[1]">
      {/* Background removed - using global background system */}

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-label uppercase tracking-wider text-neon-cyan mb-4">
            Testimonials
          </p>
          <h2 className="text-heading-1 md:text-display-m mb-6">
            Trusted by Industry Leaders
          </h2>
          <p className="text-body-l text-slate-300 max-w-3xl mx-auto">
            What our clients say about working with us
          </p>
        </motion.div>

        {/* Desktop Grid View */}
        <div className="hidden lg:block">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="testimonials-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} index={index} />
            ))}
          </motion.div>
        </div>

        {/* Mobile/Tablet AutoScroll Carousel */}
        <div className="lg:hidden">
          <AutoScrollCarousel speed={40} gap={24} pauseOnHover={true}>
            {testimonials.map((testimonial, index) => (
              <div key={index} className="w-[340px]">
                <TestimonialCard testimonial={testimonial} index={index} />
              </div>
            ))}
          </AutoScrollCarousel>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

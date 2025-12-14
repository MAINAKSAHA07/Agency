import { motion } from 'framer-motion';
import { Send, Mail, Phone, Calendar } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="contact-section section-padding relative z-[1]">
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
          <h2 className="text-heading-1 md:text-display-m mb-6">
            Let's Build Something Amazing
          </h2>
          <p className="text-body-l text-slate-300 max-w-3xl mx-auto">
            Start your digital transformation today. Get in touch and let's discuss how we can help your business grow.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <div className="contact-glass-panel glass-elevated rounded-3xl p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name and Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-body-s mb-2 text-slate-300">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="input-glass"
                      placeholder="Mainak Saha"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-body-s mb-2 text-slate-300">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-glass"
                      placeholder="mainak@example.com"
                      required
                    />
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label htmlFor="company" className="block text-body-s mb-2 text-slate-300">
                    Company (Optional)
                  </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="input-glass"
                      placeholder="Mainak's Company"
                    />
                </div>

                {/* Service Interest */}
                <div>
                  <label htmlFor="service" className="block text-body-s mb-2 text-slate-300">
                    Service Interest
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="input-glass"
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="consulting">Tech Consulting</option>
                    <option value="development">Product Development</option>
                    <option value="ai">AI & Automation</option>
                    <option value="marketing">Digital Marketing</option>
                    <option value="branding">Brand Strategy</option>
                    <option value="web-mobile">Web & Mobile Solutions</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-body-s mb-2 text-slate-300">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="input-glass resize-y"
                    placeholder="Tell us about your project..."
                    required
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full md:w-auto btn-primary flex items-center justify-center gap-2 px-12"
                >
                  Send Message
                  <Send className="w-4 h-4" />
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Contact Cards */}
            {[
              {
                icon: Mail,
                title: 'Email Us',
                content: 'hello@agency.com',
                link: 'mailto:hello@agency.com',
                color: 'neon-cyan',
              },
              {
                icon: Phone,
                title: 'Call Us',
                content: '+1 (555) 123-4567',
                link: 'tel:+15551234567',
                color: 'electric-blue',
              },
              {
                icon: Calendar,
                title: 'Book a Call',
                content: 'Schedule a meeting',
                link: '#',
                color: 'soft-purple',
              },
            ].map((contact, index) => {
              const Icon = contact.icon;
              return (
                <motion.a
                  key={index}
                  href={contact.link}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass-elevated rounded-2xl p-6 block group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl glass flex items-center justify-center flex-shrink-0">
                      <Icon className={`w-6 h-6 ${
                        contact.color === 'neon-cyan' ? 'text-neon-cyan' :
                        contact.color === 'electric-blue' ? 'text-electric-blue' :
                        'text-soft-purple'
                      }`} />
                    </div>
                    <div>
                      <div className="text-caption text-slate-400 mb-1">{contact.title}</div>
                      <div className="text-body-m font-medium group-hover:text-neon-cyan transition-colors">
                        {contact.content}
                      </div>
                    </div>
                  </div>
                </motion.a>
              );
            })}

            {/* Social Links */}
            <div className="glass-elevated rounded-2xl p-6">
              <div className="text-body-s text-slate-400 mb-4">Follow Us</div>
              <div className="flex gap-4">
                {['Twitter', 'LinkedIn', 'GitHub'].map((social, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 rounded-lg glass flex items-center justify-center text-slate-300 hover:text-neon-cyan transition-colors"
                  >
                    {social[0]}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;


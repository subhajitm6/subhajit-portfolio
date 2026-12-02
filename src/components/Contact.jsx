import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { HiMail, HiLocationMarker } from 'react-icons/hi';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';

const contactInfo = [
  {
    icon: <HiMail className="w-5 h-5" />,
    label: 'Email',
    value: 'subhajitmanna367@gmail.com',
    href: 'mailto:subhajitmanna367@gmail.com',
  },
  {
    icon: <FaGithub className="w-5 h-5" />,
    label: 'GitHub',
    value: 'subhajitm6',
    href: 'https://github.com/subhajitm6',
  },
  {
    icon: <FaLinkedinIn className="w-5 h-5" />,
    label: 'LinkedIn',
    value: 'Subhajit Manna',
    href: 'https://www.linkedin.com/in/subhajit-manna-1608651a9/',
  },
];

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full identity name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Transmission frequency (email) is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = 'Invalid frequency format (email)';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Transmission content (message) is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error for this field as user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
    // Clear status message when user starts typing again
    if (status.message) {
      setStatus({ type: '', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);
    setStatus({ type: 'info', message: 'Initiating transmission...' });

    // Use environment variable for Web3Forms access key
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      console.error('Critical Error: Web3Forms access key is missing!');
      setStatus({ type: 'error', message: 'Configuration error. Transmission aborted.' });
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        console.log('TRANSMISSION SUCCESSFUL:', result);
        setStatus({ type: 'success', message: 'Message sent successfully!' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        console.error('TRANSMISSION FAILED:', result);
        setStatus({ type: 'error', message: result.message || 'Message failed to send. Please try again.' });
      }
    } catch (err) {
      console.error('TRANSMISSION FAILED:', err);
      setStatus({ type: 'error', message: 'Message failed to send. Please check your connection.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background patterns */}
      <div className="absolute inset-0 bg-web opacity-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-xs font-display text-theme-5 bg-theme-2 border border-theme-3 px-4 py-1.5 rounded-full uppercase tracking-[0.35em] mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-theme-6">
            Contact <span className="text-theme-4">Me</span>
          </h2>
          <div className="w-24 h-1 section-divider mx-auto mt-6 rounded-full" />
          <p className="text-theme-5 mt-6 max-w-lg mx-auto text-sm italic">
            Feel free to reach out for collaboration, opportunities, or inquiries.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="rounded-3xl p-5 sm:p-8 lg:p-10 space-y-5 sm:space-y-6 border border-theme-3 bg-theme-2 relative overflow-hidden group shadow-xl">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-theme-5 uppercase tracking-widest ml-1">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className={`w-full px-5 py-4 rounded-xl bg-theme-1 border ${errors.name ? 'border-signature' : 'border-theme-3'} text-theme-6 placeholder-theme-5/55 hover:border-theme-5 focus:border-signature focus:outline-none transition-all text-sm`}
                  />
                  {errors.name && <p className="text-signature text-[10px] uppercase tracking-wider ml-1">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-theme-5 uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className={`w-full px-5 py-4 rounded-xl bg-theme-1 border ${errors.email ? 'border-signature' : 'border-theme-3'} text-theme-6 placeholder-theme-5/55 hover:border-theme-5 focus:border-signature focus:outline-none transition-all text-sm`}
                  />
                  {errors.email && <p className="text-signature text-[10px] uppercase tracking-wider ml-1">{errors.email}</p>}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-theme-5 uppercase tracking-widest ml-1">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Your message goes here..."
                  className={`w-full px-5 py-4 rounded-xl bg-theme-1 border ${errors.message ? 'border-signature' : 'border-theme-3'} text-theme-6 placeholder-theme-5/55 hover:border-theme-5 focus:border-signature focus:outline-none transition-all text-sm resize-none`}
                />
                {errors.message && <p className="text-signature text-[10px] uppercase tracking-wider ml-1">{errors.message}</p>}
              </div>

              {status.message && (
                <div className={`text-center py-2.5 px-4 rounded-xl text-sm font-medium ${status.type === 'success' ? 'bg-theme-1 text-signature border border-signature' :
                  status.type === 'error' ? 'bg-theme-1 text-theme-5 border border-theme-4' :
                    'bg-theme-3/35 text-theme-5 border border-theme-3'
                  }`}>
                  {status.message}
                </div>
              )}

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={!isSubmitting ? { scale: 1.01 } : {}}
                whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                className={`btn-signature w-full py-4 rounded-xl text-sm font-bold uppercase tracking-wider ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2 space-y-6"
          >
            {contactInfo.map((info, i) => (
              <motion.a
                key={info.label}
                href={info.href}
                target={info.label === 'LinkedIn' || info.label === 'GitHub' ? '_blank' : undefined}
                rel={info.label === 'LinkedIn' || info.label === 'GitHub' ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                whileHover={{ scale: 1.02, x: 6, transition: { duration: 0.2, delay: 0 } }}
                className="rounded-2xl p-4 sm:p-6 flex items-center gap-3.5 sm:gap-5 group border border-theme-3 hover:border-signature/75 transition-all duration-300 bg-theme-2 shadow-md min-w-0"
              >
                <div className="p-3 sm:p-4 rounded-xl bg-theme-3/35 text-theme-5 group-hover:bg-signature group-hover:text-theme-1 group-hover:border-signature transition-all border border-theme-3 flex-shrink-0">
                  {info.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] text-theme-4 uppercase tracking-[0.2em] font-bold">{info.label}</p>
                  <p className="text-xs sm:text-sm text-theme-6 group-hover:text-signature font-medium mt-1 truncate transition-colors">{info.value}</p>
                </div>
              </motion.a>
            ))}

            {/* Location Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              whileHover={{ scale: 1.02, x: 6, transition: { duration: 0.2, delay: 0 } }}
              className="rounded-2xl p-4 sm:p-6 flex items-center gap-3.5 sm:gap-5 group border border-theme-3 hover:border-signature/75 transition-all duration-300 bg-theme-2 shadow-md min-w-0 cursor-default"
            >
              <div className="p-3 sm:p-4 rounded-xl bg-theme-3/35 text-theme-5 group-hover:bg-signature group-hover:text-theme-1 group-hover:border-signature transition-all border border-theme-3 flex-shrink-0">
                <HiLocationMarker className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] text-theme-4 uppercase tracking-[0.2em] font-bold">Location</p>
                <p className="text-xs sm:text-sm text-theme-6 group-hover:text-signature font-medium mt-1 transition-colors">India</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

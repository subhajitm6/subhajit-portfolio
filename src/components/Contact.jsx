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
          className="text-center mb-16"
        >
          <span className="text-sm font-display text-[#1EFEA0] uppercase tracking-[0.4em] mb-4 block">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-6xl font-bold font-heading text-[#E6F6FF]">
            Contact <span className="text-[#4DB6D6]">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#1EFEA0] to-[#4DB6D6] mx-auto mt-6 rounded-full" />
          <p className="text-[#A9E4F7] mt-6 max-w-lg mx-auto text-sm italic opacity-90">
            Feel free to reach out for collaboration, opportunities, or inquiries.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="rounded-3xl p-8 sm:p-10 space-y-6 border border-[#4DB6D6]/20 bg-[#104E6F]/60 relative overflow-hidden group">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#A9E4F7] uppercase tracking-widest ml-1">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className={`w-full px-5 py-4 rounded-xl bg-[#0B2A3D] border ${errors.name ? 'border-[#1EFEA0]' : 'border-[#4DB6D6]/20'} text-[#E6F6FF] placeholder-[#A9E4F7]/40 focus:border-[#1EFEA0] focus:outline-none transition-all text-sm`}
                  />
                  {errors.name && <p className="text-[#1EFEA0] text-[10px] uppercase tracking-wider ml-1">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#A9E4F7] uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className={`w-full px-5 py-4 rounded-xl bg-[#0B2A3D] border ${errors.email ? 'border-[#1EFEA0]' : 'border-[#4DB6D6]/20'} text-[#E6F6FF] placeholder-[#A9E4F7]/40 focus:border-[#1EFEA0] focus:outline-none transition-all text-sm`}
                  />
                  {errors.email && <p className="text-[#1EFEA0] text-[10px] uppercase tracking-wider ml-1">{errors.email}</p>}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#A9E4F7] uppercase tracking-widest ml-1">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Your message goes here..."
                  className={`w-full px-5 py-4 rounded-xl bg-[#0B2A3D] border ${errors.message ? 'border-[#1EFEA0]' : 'border-[#4DB6D6]/20'} text-[#E6F6FF] placeholder-[#A9E4F7]/40 focus:border-[#1EFEA0] focus:outline-none transition-all text-sm resize-none`}
                />
                {errors.message && <p className="text-[#1EFEA0] text-[10px] uppercase tracking-wider ml-1">{errors.message}</p>}
              </div>

              {status.message && (
                <div className={`text-center py-2 px-4 rounded-lg text-sm font-medium ${status.type === 'success' ? 'bg-[#1EFEA0]/15 text-[#1EFEA0] border border-[#1EFEA0]/30' :
                  status.type === 'error' ? 'bg-[#104E6F] text-[#4DB6D6] border border-[#4DB6D6]' :
                    'bg-[#4DB6D6]/15 text-[#4DB6D6] border border-[#4DB6D6]/30'
                  }`}>
                  {status.message}
                </div>
              )}

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={!isSubmitting ? { scale: 1.01 } : {}}
                whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                className={`w-full py-4 rounded-xl text-sm font-bold uppercase tracking-wider transition-all bg-[#1EFEA0] text-[#0B2A3D] hover:bg-[#4DB6D6] ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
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
                whileHover={{ scale: 1.02, x: 6 }}
                className="rounded-2xl p-6 flex items-center gap-5 group border border-[#4DB6D6]/20 hover:border-[#1EFEA0]/50 transition-all duration-300 bg-[#104E6F]/60"
              >
                <div className="p-4 rounded-xl bg-[#0B2A3D] text-[#1EFEA0] group-hover:bg-[#1EFEA0] group-hover:text-[#0B2A3D] transition-all border border-[#4DB6D6]/20">
                  {info.icon}
                </div>
                <div>
                  <p className="text-[10px] text-[#A9E4F7] uppercase tracking-[0.2em] font-bold">{info.label}</p>
                  <p className="text-sm text-[#E6F6FF] font-medium mt-1 truncate">{info.value}</p>
                </div>
              </motion.a>
            ))}

            {/* Location Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="rounded-2xl p-6 flex items-center gap-5 border border-[#4DB6D6]/20 bg-[#104E6F]/60"
            >
              <div className="p-4 rounded-xl bg-[#0B2A3D] text-[#1EFEA0] border border-[#4DB6D6]/20">
                <HiLocationMarker className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-[#A9E4F7] uppercase tracking-[0.2em] font-bold">Location</p>
                <p className="text-sm text-[#E6F6FF] font-medium mt-1">India</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

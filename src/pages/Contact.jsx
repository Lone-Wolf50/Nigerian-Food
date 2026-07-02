import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import { useToast } from '../context/ToastContext';
import Button from '../components/Shared/Button';
import SectionTitle from '../components/Shared/SectionTitle';

export default function Contact() {
  usePageTitle('Contact Us');
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Show mock toast confirmation
    showToast('Your message has been sent successfully!', 'success');

    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div className="flex flex-col w-full pb-20 max-w-7xl mx-auto z-10 text-left px-6 md:px-12 py-12 md:py-20">
      
      <SectionTitle
        subtitle="Get In Touch"
        title="We'd Love To Hear From You"
        align="center"
        className="mb-16"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Contact Info Panel (cols 1-4) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-brand-card border border-brand-border/40 rounded-2xl p-6 md:p-8 flex flex-col gap-8">
            <h3 className="font-serif text-xl font-bold text-white tracking-wide border-b border-brand-border/40 pb-4">
              Contact Info
            </h3>

            {/* Info Items */}
            <div className="flex flex-col gap-6 text-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red flex-shrink-0">
                  <FaPhone size={14} />
                </div>
                <div className="flex flex-col">
                  <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Phone</span>
                  <span className="text-white font-medium mt-1">+234 (0) 800-HUFFPUFF</span>
                  <span className="text-brand-textMuted text-xs mt-0.5">Mon - Sat: 9:00 AM - 10:00 PM</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red flex-shrink-0">
                  <FaEnvelope size={14} />
                </div>
                <div className="flex flex-col">
                  <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Email</span>
                  <span className="text-white font-medium mt-1">order@huffandpuff.com</span>
                  <span className="text-brand-textMuted text-xs mt-0.5">We respond within 24 hours</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red flex-shrink-0">
                  <FaMapMarkerAlt size={14} />
                </div>
                <div className="flex flex-col">
                  <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Location</span>
                  <span className="text-white font-medium mt-1">123 Culinary Boulevard</span>
                  <span className="text-brand-textMuted text-xs mt-0.5">Victoria Island, Lagos, Nigeria</span>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Map Placeholder */}
          <div className="bg-brand-card border border-brand-border/40 rounded-2xl p-4 h-[220px] flex flex-col justify-center items-center relative overflow-hidden select-none">
            <div className="absolute inset-0 bg-zinc-950 opacity-40"></div>
            {/* Grid pattern mock */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: 'radial-gradient(#E53E3E 1px, transparent 1px)',
              backgroundSize: '24px 24px'
            }}></div>
            <FaMapMarkerAlt className="text-brand-red text-3.5xl mb-3 relative animate-[bounce_2.5s_infinite]" />
            <span className="text-white font-serif font-bold text-sm relative">Map View</span>
            <span className="text-brand-textMuted text-2xs mt-1 relative uppercase tracking-wider font-semibold">Victoria Island, Lagos</span>
          </div>
        </div>

        {/* Contact Form Panel (cols 5-12) */}
        <div className="lg:col-span-8 bg-brand-card border border-brand-border/40 rounded-2xl p-6 md:p-8 flex flex-col gap-6">
          <h3 className="font-serif text-xl font-bold text-white tracking-wide border-b border-brand-border/40 pb-4">
            Send Us A Message
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Name & Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Jane Doe"
                  className={`bg-brand-elevated border px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                    errors.name ? 'border-brand-red' : 'border-brand-border'
                  }`}
                />
                {errors.name && <span className="text-brand-red text-xs">{errors.name}</span>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. jane@example.com"
                  className={`bg-brand-elevated border px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                    errors.email ? 'border-brand-red' : 'border-brand-border'
                  }`}
                />
                {errors.email && <span className="text-brand-red text-xs">{errors.email}</span>}
              </div>

            </div>

            {/* Subject */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="subject" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="How can we assist you?"
                className={`bg-brand-elevated border px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                  errors.subject ? 'border-brand-red' : 'border-brand-border'
                }`}
              />
              {errors.subject && <span className="text-brand-red text-xs">{errors.subject}</span>}
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Type your message here..."
                className={`bg-brand-elevated border px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red resize-none transition-colors ${
                  errors.message ? 'border-brand-red' : 'border-brand-border'
                }`}
              />
              {errors.message && <span className="text-brand-red text-xs">{errors.message}</span>}
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full sm:w-fit px-8 group mt-2 h-[52px]">
              <span>Send Message</span>
              <FaPaperPlane className="ml-2 text-xs group-hover:translate-x-1 group-hover:translate-y-[-1px] transition-transform" />
            </Button>

          </form>
        </div>

      </div>

    </div>
  );
}

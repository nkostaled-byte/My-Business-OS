import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useToast } from '../context/ToastContext';
import api from '../lib/api-client';
import { 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  HelpCircle, 
  Building, 
  UsersRound, 
  Handshake, 
  MessageSquare
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { addToast } = useToast();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    subject: 'General Enquiry',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const result = await api.post('/api/contact', {
        name: formData.name,
        businessName: formData.businessName,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
      });

      if (result.success) {
        setFormSubmitted(true);
        addToast('Message sent. We will reply within one business day.', 'success');
      } else {
        addToast(result.error || 'Could not send your message. Please try again.', 'error');
      }
    } catch {
      addToast('Could not send your message. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const contactCards = [
    {
      icon: UsersRound,
      title: 'Sales & Growth',
      desc: 'Talk with our advisors about custom software, pricing, and scaling your business.',
      contact: 'hello@mygrafixmedia.com'
    },
    {
      icon: HelpCircle,
      title: 'Customer Support',
      desc: 'Need technical assistance with your website, orders, or POS? Reach out to our support team.',
      contact: 'hello@mygrafixmedia.com'
    },
    {
      icon: Handshake,
      title: 'Partnerships',
      desc: 'Explore agency partnerships, integration collaborations, and affiliate opportunities.',
      contact: 'hello@mygrafixmedia.com'
    },
    {
      icon: MessageSquare,
      title: 'General Enquiries',
      desc: 'For media, press, and general questions regarding our platform.',
      contact: 'hello@mygrafixmedia.com'
    }
  ];

  const faqs = [
    {
      q: 'How long does a website take to launch?',
      a: 'Your website is built from your dashboard content. You can customise your branding, services and products, then publish when you are ready.'
    },
    {
      q: 'Can I migrate my current website?',
      a: 'Our team can help move your domain, customer records and product catalogue. Contact us with your current setup and we will confirm what is involved.'
    },
    {
      q: 'Do you offer secure hosting?',
      a: 'Hosted sites use SSL certificates and global edge delivery. Contact us if you need details about the current hosting configuration.'
    },
    {
      q: 'Do you build custom software features?',
      a: 'Contact us to discuss custom setup, data migration or integrations for your business. We will confirm what is possible for your workflow.'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-20 lg:pt-32 lg:pb-28 border-b border-slate-200 dark:border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-indigo-500/5 to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto"
          >
            Contact <span className="text-indigo-600 dark:text-indigo-400">My Business OS</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            We are here to help your business grow. Reach out to our team with any questions, partnership ideas, or support requests.
          </motion.p>
        </div>
      </section>

      {/* Department Cards */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactCards.map((c, idx) => {
              const Icon = c.icon;
              return (
                <div key={idx} className="glass-panel rounded-3xl p-6 space-y-3 hover:border-indigo-400/50 transition-colors flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{c.title}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{c.desc}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                    <a
                      href={`mailto:${c.contact}`}
                      className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      {c.contact}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Contact Form & Info */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2 glass-panel rounded-3xl p-8 sm:p-10 space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">Send us a message</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Fill out the form below and our team will respond promptly.</p>
            </div>

            {!formSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass-subtle text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-business" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Business Name</label>
                    <input
                      id="contact-business"
                      type="text"
                      placeholder="My Business"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass-subtle text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="john@business.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass-subtle text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Phone Number</label>
                    <input
                      id="contact-phone"
                      type="text"
                      placeholder="+27 82 123 4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass-subtle text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Subject</label>
                  <select
                    id="contact-subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl glass-subtle text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500"
                  >
                    <option>General Enquiry</option>
                    <option>Sales & Pricing</option>
                    <option>Technical Support</option>
                    <option>Partnership</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Message</label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    placeholder="Tell us how we can help you..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl glass-subtle text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-500/20 transition-[color,background-color,border-color,box-shadow,transform,opacity] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                >
                  <Send className="w-4 h-4" /> {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            ) : (
              <div className="py-16 text-center space-y-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold">Message sent</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Thanks for getting in touch. We will reply to {formData.email} within one business
                  day. If you need to reach us directly, email{' '}
                  <a
                    href="mailto:hello@mygrafixmedia.com"
                    className="font-semibold text-indigo-600 hover:underline"
                  >
                    hello@mygrafixmedia.com
                  </a>
                  .
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-md cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>

          {/* Office Details & Hours */}
          <div className="space-y-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Headquarters</h3>
              
              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900 dark:text-slate-100">Cape Town Office</p>
                    <p className="text-slate-500 mt-0.5">124 Long Street, Cape Town City Centre, 8001, South Africa</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900 dark:text-slate-100">Business Hours</p>
                    <p className="text-slate-500 mt-0.5">Monday - Friday: 08:00 - 18:00 SAST<br />Saturday: 09:00 - 14:00 SAST</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900 dark:text-slate-100">Email & Support</p>
                    <p className="text-slate-500 mt-0.5">
                      Use the contact form and we will reply within one business day.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Frequently Asked Questions</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">Quick answers to common questions about our services.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="glass-panel rounded-2xl p-6 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{faq.q}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

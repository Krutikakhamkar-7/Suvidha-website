import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Linkedin, Instagram } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { SectionHeader } from '../components/SectionHeader';
import { FAQAccordion } from '../components/FAQAccordion';
import { contactInfo } from '../data/content';

function Contact() {
  const faqItems = [
    {
      question: 'What are your office hours?',
      answer: 'We are available Monday to Friday from 10 AM to 6 PM IST. For urgent matters, please call our helpline.'
    },
    {
      question: 'How can I get in touch with the right department?',
      answer: 'You can email us with your subject line, and we\'ll direct your inquiry to the appropriate team member.'
    },
    {
      question: 'Do you provide internship placements?',
      answer: 'Yes! We offer placements and career support as part of our internship programs. Contact us to learn more.'
    },
    {
      question: 'How quickly do you respond to inquiries?',
      answer: 'We aim to respond to all inquiries within 24-48 hours on business days.'
    }
  ];

  return (
    <div className="overflow-hidden">
      <HeroSection
        title="Get In Touch"
        subtitle="Connect with Suvidha Foundation for internships, donations, partnerships, or any inquiry"
        backgroundImage="https://suvidhafoundationedutech.org/img/about.jpg"
      />

      {/* Contact Information */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20"
            >
              <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-4">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Call Us</h3>
              <a
                href={`tel:${contactInfo.phone}`}
                className="text-lg text-secondary font-bold hover:text-secondary/80 transition"
              >
                {contactInfo.phone}
              </a>
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20"
            >
              <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center mb-4">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Email Us</h3>
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-lg text-primary font-bold hover:text-primary/80 transition break-all"
              >
                {contactInfo.email}
              </a>
            </motion.div>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20"
            >
              <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center mb-4">
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Visit Us</h3>
              <p className="text-slate-700 font-semibold">Nagpur & Hyderabad</p>
              <p className="text-slate-600 text-sm mt-1">India</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Office Details */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">Our Offices</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Nagpur */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100"
            >
              <MapPin className="w-6 h-6 text-secondary mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Nagpur Headquarters</h3>
              <p className="text-slate-700 leading-relaxed">
                {contactInfo.nagpur.address}
              </p>
              <p className="text-slate-600 text-sm mt-4">
                Pincode: <span className="font-semibold">{contactInfo.nagpur.pincode}</span>
              </p>
            </motion.div>

            {/* Hyderabad */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100"
            >
              <MapPin className="w-6 h-6 text-secondary mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Hyderabad Office</h3>
              <p className="text-slate-700 leading-relaxed">
                {contactInfo.hyderabad.address}
              </p>
              <p className="text-slate-600 text-sm mt-4">
                Pincode: <span className="font-semibold">{contactInfo.hyderabad.pincode}</span>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Get in Touch"
            title="Send us a Message"
            subtitle="We'll get back to you as soon as possible"
          />
          <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for contacting us! We will be in touch soon.'); }} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full px-6 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <input
                type="email"
                placeholder="Your Email"
                required
                className="w-full px-6 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              required
              className="w-full px-6 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <select
              defaultValue=""
              required
              className="w-full px-6 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-slate-700"
            >
              <option value="">Select Inquiry Type</option>
              <option value="internship">Internship Program</option>
              <option value="donation">Donation</option>
              <option value="partnership">Partnership</option>
              <option value="other">Other</option>
            </select>
            <textarea
              placeholder="Your Message"
              rows="6"
              required
              className="w-full px-6 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            />
            <button
              type="submit"
              className="w-full px-8 py-3 bg-gradient-to-r from-secondary to-secondary/80 text-white font-bold rounded-lg hover:shadow-lg transition-all"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Social Links */}
      <section className="py-12 bg-gradient-to-br from-slate-50 to-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Connect With Us On Social Media</h3>
          <div className="flex justify-center gap-6">
            <a
              href={contactInfo.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-white hover:bg-secondary/10 transition shadow-lg hover:shadow-xl"
            >
              <Instagram className="w-6 h-6 text-secondary" />
            </a>
            <a
              href={contactInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-white hover:bg-primary/10 transition shadow-lg hover:shadow-xl"
            >
              <Linkedin className="w-6 h-6 text-primary" />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Helpful Information"
            title="Frequently Asked Questions"
            subtitle="Quick answers to common questions"
          />
          <FAQAccordion items={faqItems} />
        </div>
      </section>
    </div>
  );
}

export default Contact;

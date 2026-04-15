import { motion } from 'framer-motion';
import { Heart, Zap, Users, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { Carousel } from '../components/Carousel';
import { StatsSection } from '../components/StatsSection';
import { SectionHeader } from '../components/SectionHeader';
import { ProgramCard } from '../components/ProgramCard';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';
import { FAQAccordion } from '../components/FAQAccordion';
import {
  suvidhaProgramsData,
  carouselSlides,
  testimonials,
  partners,
  dronAIProgram,
  icaiieEvent
} from '../data/content';

function Home() {
  const faqItems = [
    {
      question: 'What is Suvidha Foundation?',
      answer: 'Founded on September 8, 1995, Suvidha Foundation is an internationally recognized non-profit organization dedicated to empowering communities through education, research, sustainability, and women empowerment.'
    },
    {
      question: 'How can I support Suvidha Foundation?',
      answer: 'You can support us through donations, volunteering, or partnering on specific projects. Every contribution helps us create a self-reliant and educated society.'
    },
    {
      question: 'How do I apply for internship programs?',
      answer: 'We offer various internship programs throughout the year. Visit our programs page to learn about current opportunities and application processes.'
    },
    {
      question: 'Is my donation tax-deductible?',
      answer: 'Yes! Suvidha Foundation has 80G and 12A tax exemption certificates, making all donations completely tax-deductible.'
    }
  ];

  const iconMap = {
    'Healthy Food': Heart,
    'Social Awareness': Zap,
    'Tree Plantation': Globe,
    'Health Care': Heart,
    'Primary Education': Users,
    'Social Care': Users
  };

  return (
    <div className="overflow-hidden">
      {/* Carousel/Hero */}
      <Carousel slides={carouselSlides} />

      {/* Stats */}
      <StatsSection stats={suvidhaProgramsData.stats} />

      {/* About Section - Mission Focus */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-4 py-1.5 bg-secondary/10 rounded-full mb-6">
                <span className="text-sm font-bold text-secondary uppercase tracking-wider">About Us</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                Serving Society Since 1995
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                {suvidhaProgramsData.mission}
              </p>
              <div className="space-y-4 mb-8 border-l-4 border-secondary pl-4">
                <div>
                  <h3 className="font-bold text-primary text-lg mb-2">Our Focus</h3>
                  <p className="text-slate-600 leading-relaxed">{suvidhaProgramsData.focus}</p>
                </div>
              </div>
              <Link
                to="/about"
                className="inline-block px-8 py-3 bg-gradient-to-r from-primary to-primary/80 text-white font-bold rounded-lg hover:shadow-lg transition-all"
              >
                Learn Our Story
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://suvidhafoundationedutech.org/img/about.jpg"
                alt="Suvidha Foundation"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Programs/Causes */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Our Impact"
            title="Causes for a Sustainable Future"
            subtitle="We work across multiple dimensions to create lasting positive change"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {suvidhaProgramsData.causes.map((cause) => (
              <ProgramCard
                key={cause.title}
                title={cause.title}
                description={cause.description}
                icon={iconMap[cause.title]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* DronAI Program */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Premium Program"
            title={dronAIProgram.title}
            subtitle={dronAIProgram.description}
          />
          <div className="space-y-10">
            {dronAIProgram.benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center"
              >
                <div className="space-y-4">
                  <h3 className="text-2xl lg:text-3xl font-bold text-slate-900">{benefit.title}</h3>
                  <p className="text-base text-secondary font-bold">{benefit.subtitle}</p>
                  <p className="text-lg text-slate-600 leading-relaxed">{benefit.detail}</p>
                  <a
                    href={benefit.link || 'https://suvidhafoundationedutech.org/DronAI/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 px-6 py-2.5 bg-secondary text-white font-bold rounded-lg hover:bg-secondary/90 transition"
                  >
                    {benefit.cta}
                  </a>
                </div>
                <div className="h-96 rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={`https://suvidhafoundationedutech.org/img/Banner${1 + index * 2 || 2}.jpg`}
                    alt={benefit.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ICAIIE Event */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">{icaiieEvent.title}</h2>
            <p className="text-2xl font-semibold text-white/90 mb-2">{icaiieEvent.subtitle}</p>
            <p className="text-lg text-white/80 mb-8">{icaiieEvent.date}</p>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto text-lg">{icaiieEvent.theme}</p>
            <a
              href="https://forms.gle/pD89BmSfZhioPFK99"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-white text-primary font-bold rounded-lg hover:shadow-lg transition"
            >
              Learn More
            </a>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Success Stories"
            title="What people say about Suvidha"
            subtitle="Real experiences from our community members and interns"
          />
          <TestimonialsCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Collaborations"
            title="Our Partners & Collaborators"
            subtitle="We work with leading institutions and organizations"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center p-6 bg-slate-50 rounded-xl hover:shadow-lg transition"
              >
                <img
                  src={partner.image}
                  alt={partner.name}
                  className="max-h-16 object-contain"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Visual Stories"
            title="Gallery Preview"
            subtitle="Moments from our events,  programs, and impact"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -8 }}
              className="relative h-64 rounded-xl overflow-hidden group shadow-lg"
            >
              <img
                src="https://suvidhafoundationedutech.org/img/Events/Tree-Plantation.jpg"
                alt="Tree Plantation"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-60 group-hover:opacity-80 transition" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <p className="font-bold text-lg">Tree Plantation</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -8 }}
              transition={{ delay: 0.1 }}
              className="relative h-64 rounded-xl overflow-hidden group shadow-lg"
            >
              <img
                src="https://suvidhafoundationedutech.org/img/GamingEventSuvidhaFoundation.jpg"
                alt="Gaming Event"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-60 group-hover:opacity-80 transition" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <p className="font-bold text-lg">Gaming Event</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -8 }}
              transition={{ delay: 0.2 }}
              className="relative h-64 rounded-xl overflow-hidden group shadow-lg md:col-span-1 lg:col-span-1"
            >
              <img
                src="https://suvidhafoundationedutech.org/img/Innovation_Kit_Distribution.jpg"
                alt="Innovation Kit"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-60 group-hover:opacity-80 transition" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <p className="font-bold text-lg">Innovation Kit</p>
              </div>
            </motion.div>
          </div>
          <div className="text-center mt-10">
            <Link
              to="/gallery"
              className="inline-block px-8 py-3 bg-gradient-to-r from-primary to-primary/80 text-white font-bold rounded-lg hover:shadow-lg transition-all"
            >
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Common Questions"
            title="Frequently Asked Questions"
            subtitle="Find answers to common questions about our programs and impact"
          />
          <FAQAccordion items={faqItems} />
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-50 to-primary/5">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Stay Updated with Our Impact
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Subscribe to our newsletter to get updates on programs, events, and opportunities
            </p>
            <form onSubmit={(e) => { e.preventDefault(); }} className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="flex-1 px-6 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-gradient-to-r from-secondary to-secondary/80 text-white font-bold rounded-lg hover:shadow-lg transition"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Join Our Mission
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Whether you want to apply for an internship, donate, or partner with us, we're ready to create change together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://forms.gle/tyAPwKqmGjp8BPH99"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-white text-primary font-bold rounded-lg hover:shadow-lg transition"
              >
                Apply for Program
              </a>
              <Link
                to="/donate"
                className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition"
              >
                Support Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;

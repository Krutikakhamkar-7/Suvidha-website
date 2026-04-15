import { motion } from 'framer-motion';
import { HeroSection } from '../components/HeroSection';
import { SectionHeader } from '../components/SectionHeader';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';
import { FAQAccordion } from '../components/FAQAccordion';
import { suvidhaProgramsData, testimonials, teamMembers } from '../data/content';

function About() {
  const timeline = [
    { year: '1995', event: 'Foundation Established on September 8' },
    { year: '2005', event: 'Expansion across multiple states' },
    { year: '2015', event: 'International recognition achieved' },
    { year: '2025', event: 'Global reach of 75,000+ alumni network' }
  ];

  const faqItems = [
    {
      question: 'When was Suvidha Foundation established?',
      answer: 'Suvidha Foundation was founded on September 8, 1995 as Suvidha Mahila Mandal, an internationally recognized non-profit organization.'
    },
    {
      question: 'What is the mission of Suvidha Foundation?',
      answer: 'Our mission is to create a self-reliant and educated society by fostering innovation, skill development, and social awareness through diverse initiatives.'
    },
    {
      question: 'How has Suvidha Foundation grown?',
      answer: 'Over three decades, we have grown from a local initiative to an international organization impacting millions across 15+ countries with a network of over 300,000 volunteers.'
    }
  ];

  return (
    <div className="overflow-hidden">
      <HeroSection
        title="About Suvidha Foundation"
        subtitle="Three decades of empowering communities through education, research, and social change"
        backgroundImage="https://suvidhafoundationedutech.org/img/about.jpg"
      />

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20"
            >
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed">{suvidhaProgramsData.mission}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20"
            >
              <h3 className="text-2xl font-bold text-secondary mb-4">Our Focus</h3>
              <p className="text-slate-600 leading-relaxed">{suvidhaProgramsData.focus}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20"
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Impact</h3>
              <p className="text-slate-600 leading-relaxed">
                Serving communities across 15+ countries with 3 lakhs volunteers, planting 54 lakhs trees, and building 1 crore internship goal.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Journey"
            title="Our Timeline of Growth"
            subtitle="From a local initiative in 1995 to a global force for change"
          />
          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-6 items-center"
              >
                <div className="w-24 flex-shrink-0">
                  <span className="block text-3xl font-bold text-primary">{item.year}</span>
                </div>
                <div className="flex-1 p-6 bg-white rounded-xl border border-slate-100 shadow-lg hover:shadow-xl transition">
                  <p className="text-lg font-semibold text-slate-900">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Leadership"
            title="Meet Our Leadership Team"
            subtitle="Dedicated professionals guiding Suvidha's mission"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="mb-6 relative h-56 rounded-2xl overflow-hidden shadow-lg group-hover:shadow-2xl transition">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
                <p className="text-secondary font-semibold mb-3">{member.role}</p>
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-secondary transition text-sm font-medium"
                  >
                    LinkedIn Profile
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Stories"
            title="What People Say About Us"
            subtitle="Voices from our community"
          />
          <TestimonialsCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Questions"
            title="Frequently Asked Questions About Us"
          />
          <FAQAccordion items={faqItems} />
        </div>
      </section>
    </div>
  );
}

export default About;

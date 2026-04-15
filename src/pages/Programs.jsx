import { motion } from 'framer-motion';
import { HeroSection } from '../components/HeroSection';
import { SectionHeader } from '../components/SectionHeader';
import { ProgramCard } from '../components/ProgramCard';
import { Heart, Users, Zap, Globe } from 'lucide-react';
import { suvidhaProgramsData, dronAIProgram } from '../data/content';

function Programs() {
  const iconMap = {
    'Healthy Food': Heart,
    'Social Awareness': Zap,
    'Tree Plantation': Globe,
    'Health Care': Heart,
    'Primary Education': Users,
    'Social Care': Users
  };

  const internshipDomains = [
    { title: 'Web Development', description: 'Build responsive applications and full-stack solutions', color: 'from-blue-500 to-blue-600' },
    { title: 'AI & Machine Learning', description: 'Work on cutting-edge AI research and applications', color: 'from-purple-500 to-purple-600' },
    { title: 'Data Science', description: 'Transform data into meaningful insights', color: 'from-pink-500 to-pink-600' },
    { title: 'Digital Marketing', description: 'Create impactful marketing campaigns', color: 'from-orange-500 to-orange-600' },
    { title: 'Content & Communications', description: 'Tell compelling stories of social impact', color: 'from-green-500 to-green-600' },
    { title: 'Research & Innovation', description: 'Contribute to groundbreaking research', color: 'from-red-500 to-red-600' }
  ];

  return (
    <div className="overflow-hidden">
      <HeroSection
        title="Our Programs"
        subtitle="Multiple pathways to create education, innovation, and sustainable impact"
        backgroundImage="https://suvidhafoundationedutech.org/img/Suvidha_Internships.jpg"
      />

      {/* Core Causes */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Impact Areas"
            title="Our Focus Areas"
            subtitle="Six pillars of sustainable change"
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

      {/* Internship Programs */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Internships"
            title="Internship Opportunities"
            subtitle="Gain real-world experience across multiple domains"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internshipDomains.map((domain, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`p-8 rounded-2xl bg-gradient-to-br ${domain.color} text-white shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all`}
              >
                <h3 className="text-2xl font-bold mb-3">{domain.title}</h3>
                <p className="text-white/90 leading-relaxed mb-6">{domain.description}</p>
                <a
                  href="https://forms.gle/tyAPwKqmGjp8BPH99"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-2 bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-100 transition"
                >
                  Apply Now
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DronAI */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Premium AI Program"
            title={dronAIProgram.title}
            subtitle={dronAIProgram.description}
          />
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20"
            >
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="text-primary font-bold text-2xl">✓</span>
                  <span className="text-lg text-slate-700"><strong>Free 1-Year Certification</strong> in AI, Deep Learning & NLP</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold text-2xl">✓</span>
                  <span className="text-lg text-slate-700"><strong>Research Funding</strong> up to ₹50,000 for conference presentations</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold text-2xl">✓</span>
                  <span className="text-lg text-slate-700"><strong>75,000+ Alumni Network</strong> for career opportunities</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold text-2xl">✓</span>
                  <span className="text-lg text-slate-700"><strong>Internationally Recognized Diploma</strong> from Suvidha Foundation</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold text-2xl">✓</span>
                  <span className="text-lg text-slate-700"><strong>Startup Support</strong> & mentorship for research projects</span>
                </li>
              </ul>
              <a
                href="https://forms.gle/pD89BmSfZhioPFK99"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-8 px-8 py-3 bg-gradient-to-r from-primary to-primary/80 text-white font-bold rounded-lg hover:shadow-lg transition"
              >
                Apply for DronAI Program
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-secondary to-secondary/80 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Ready to Make an Impact?</h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Join one of our programs and become part of a global movement for education and social change
          </p>
          <a
            href="https://forms.gle/tyAPwKqmGjp8BPH99"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-white text-secondary font-bold rounded-lg hover:shadow-lg transition"
          >
            Apply Today
          </a>
        </div>
      </section>
    </div>
  );
}

export default Programs;

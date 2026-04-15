import { motion } from 'framer-motion';
import { HeroSection } from '../components/HeroSection';
import { SectionHeader } from '../components/SectionHeader';
import { Heart } from 'lucide-react';

function Donate() {
  const donationPlans = [
    {
      title: 'Supporter',
      amount: '₹500',
      description: 'Help us reach one more person with education and care',
      benefits: ['One-time gift', 'Tax deductible(80G)', 'Impact certificate']
    },
    {
      title: 'Champion',
      amount: '₹5,000',
      description: 'Sponsor a student\'s complete internship program',
      benefits: ['Named sponsorship', 'Regular updates', 'Tax deductible(80G)', 'Impact report'],
      featured: true
    },
    {
      title: 'Leader',
      amount: '₹50,000+',
      description: 'Become a major partner in creating lasting impact',
      benefits: ['Custom programs', 'CSR recognition', 'Quarterly reports', 'Tax deductible(80G)']
    }
  ];

  return (
    <div className="overflow-hidden">
      <HeroSection
        title="Support Our Mission"
        subtitle="Every donation creates opportunities for education, innovation, and social change"
        backgroundImage="https://suvidhafoundationedutech.org/img/SocialWork.jpg"
      />

      {/* Impact Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Your Impact"
            title="How Your Donation Makes a Difference"
            subtitle="Every rupee directly supports education, research, and sustain able impact"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20"
            >
              <div className="text-5xl font-bold text-primary mb-4">3 L+</div>
              <p className="text-lg font-semibold text-slate-900 mb-2">Volunteers Empowered</p>
              <p className="text-slate-600">Active community members working across our initiatives</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20"
            >
              <div className="text-5xl font-bold text-secondary mb-4">54 L+</div>
              <p className="text-lg font-semibold text-slate-900 mb-2">Trees Planted</p>
              <p className="text-slate-600">Environmental restoration through community action</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20"
            >
              <div className="text-5xl font-bold text-accent mb-4">15+</div>
              <p className="text-lg font-semibold text-slate-900 mb-2">Countries Reached</p>
              <p className="text-slate-600">Global network creating international opportunities</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tax Benefits */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border-2 border-primary/20 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Tax-Deductible Donations</h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Suvidha Foundation holds 80G and 12A tax exemption certificates. Your donation is 100% tax-deductible and secures long-term impact.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-sm text-slate-600 mb-1">80G Certificate</p>
                <p className="text-primary font-bold">✓</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">12A Certificate</p>
                <p className="text-primary font-bold">✓</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">CSR Eligible</p>
                <p className="text-primary font-bold">✓</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Donation Plans */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            accent="Donation Plans"
            title="Choose Your Involvement Level"
            subtitle="Flexible options to support the causes you care about"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {donationPlans.map((plan, index) => (
              <motion.div
                key={plan.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-2xl p-8 transition-all ${
                  plan.featured
                    ? 'bg-gradient-to-br from-secondary to-secondary/80 text-white shadow-2xl -translate-y-4'
                    : 'bg-slate-50 border-2 border-slate-200 hover:border-secondary'
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-slate-900 font-bold rounded-full text-sm">
                    Most Popular
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-2 ${plan.featured ? 'text-white' : 'text-slate-900'}`}>
                  {plan.title}
                </h3>
                <div className={`text-4xl font-bold mb-2 ${plan.featured ? 'text-white' : 'text-primary'}`}>
                  {plan.amount}
                </div>
                <p className={`text-base mb-6 ${plan.featured ? 'text-white/90' : 'text-slate-600'}`}>
                  {plan.description}
                </p>
                <ul className="space-y-2 mb-8">
                  {plan.benefits.map(benefit => (
                    <li key={benefit} className={`flex gap-2 ${plan.featured ? 'text-white/90' : 'text-slate-700'}`}>
                      <span className="text-lg leading-none">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-lg font-bold transition-all ${
                  plan.featured
                    ? 'bg-white text-secondary hover:bg-slate-100'
                    : 'bg-gradient-to-r from-secondary to-secondary/80 text-white hover:shadow-lg'
                }`}>
                  <Heart className="inline-block w-4 h-4 mr-2" /> Donate Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Secure Payment Banner */}
      <section className="py-12 bg-gradient-to-r from-primary/10 to-secondary/10 border-t-4 border-t-primary">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-700 font-medium">🔒 Direct bank transfer. 100% Secure</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Make a Gift That Changes Lives
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Every donation supports education, research, women empowerment, and sustainable development
          </p>
          <a
            href="https://suvidhafoundationedutech.org/SuvidhaDonations.php"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-white text-primary font-bold rounded-lg hover:shadow-lg transition"
          >
            <Heart className="inline-block w-5 h-5 mr-2" /> Donate Now
          </a>
        </div>
      </section>
    </div>
  );
}

export default Donate;

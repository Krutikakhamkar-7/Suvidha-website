import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export function HeroSection({ title, subtitle, backgroundImage, showCTA = true }) {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-transparent to-secondary/20 z-20" />
        {backgroundImage && (
          <img 
            src={backgroundImage} 
            alt="Hero background" 
            className="w-full h-full object-cover"
            loading="eager"
          />
        )}
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {title}
          </h1>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-8 max-w-2xl">
            {subtitle}
          </p>

          {showCTA && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/donate"
                className="inline-flex items-center gap-2 px-8 py-3 bg-secondary hover:bg-secondary/90 text-white font-bold rounded-lg transition-all hover:shadow-lg"
              >
                <Heart className="w-5 h-5" /> Donate Now
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white/20 hover:bg-white/30 text-white font-bold rounded-lg border border-white/30 transition-all backdrop-blur"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

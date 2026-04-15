import { motion } from 'framer-motion';

export function SectionHeader({ title, subtitle, accent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      className="text-center mb-12 lg:mb-16"
    >
      {accent && (
        <div className="inline-block px-4 py-1.5 bg-secondary/10 rounded-full mb-4">
          <span className="text-sm font-bold text-secondary uppercase tracking-wider">{accent}</span>
        </div>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

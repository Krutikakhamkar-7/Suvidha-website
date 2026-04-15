import { motion } from 'framer-motion';

export function ProgramCard({ title, description, icon: Icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -8 }}
      className="group p-8 lg:p-10 rounded-2xl bg-white border border-slate-100 shadow-lg hover:shadow-2xl transition-all"
    >
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-secondary to-secondary/60 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {Icon && <Icon className="w-7 h-7 text-white" />}
      </div>
      <h3 className="text-2xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed text-base">{description}</p>
    </motion.div>
  );
}

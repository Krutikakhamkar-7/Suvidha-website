import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export function FAQAccordion({ items }) {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <motion.div
          key={index}
          initial={false}
          className="rounded-xl border border-slate-200 overflow-hidden bg-white hover:border-secondary/50 transition-colors"
        >
          <button
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
            className="w-full px-6 py-5 flex items-center justify-between hover:bg-slate-50 transition"
          >
            <span className="text-lg font-semibold text-slate-900 text-left">{item.question}</span>
            {activeIndex === index ? (
              <ChevronUp className="w-5 h-5 text-secondary flex-shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
            )}
          </button>

          {activeIndex === index && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 text-slate-600 leading-relaxed">
                {item.answer}
              </div>
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

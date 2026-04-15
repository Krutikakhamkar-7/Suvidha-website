import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export function FloatingDonateButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <Link
      to="/donate"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-secondary to-secondary/80 text-white rounded-full shadow-2xl hover:shadow-3xl hover:scale-105 transition-all font-bold"
    >
      <Heart className="w-5 h-5" /> Donate
    </Link>
  );
}

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0F4C81',
        secondary: '#3CB371',
        accent: '#F9B233',
        surface: '#ffffff',
        background: '#F5F7FA',
        text: '#1E293B'
      },
      boxShadow: {
        soft: '0 4px 6px rgba(0, 0, 0, 0.07), 0 10px 13px rgba(0, 0, 0, 0.05)',
        'soft-lg': '0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)',
        glow: '0 0 20px rgba(60, 179, 113, 0.3)'
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(15, 76, 129, 0.1), rgba(60, 179, 113, 0.1))',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.7), rgba(245,247,250,0.8))'
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'sans-serif']
      }
    }
  },
  plugins: []
};

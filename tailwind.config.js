/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: '#F5F6F4', 2: '#EFF1EE' },
        surface: { DEFAULT: '#FFFFFF', 2: '#FAFBFA', 3: '#F2F4F2' },
        line: { DEFAULT: '#E7E9E6', strong: '#D8DBD7' },
        ink: { DEFAULT: '#141714', 2: '#5A605C', 3: '#70766F' },
        brand: { DEFAULT: '#1A8A3F', strong: '#146E32', bright: '#46BC4B', tint: '#EAF6EC' },
        danger: { DEFAULT: '#D23B2D', tint: '#FDECEA' },
        warn: { DEFAULT: '#B06A08', tint: '#FDF2DF' },
        info: { DEFAULT: '#2F6FB5', tint: '#EAF1FA' },
        // legacy aliases so older markup keeps rendering
        cotton: { DEFAULT: '#F5F6F4', deep: '#EFF1EE', dim: '#E7E9E6' },
        panel: { DEFAULT: '#FFFFFF', sunk: '#FAFBFA' },
        warp: { DEFAULT: '#141714', 2: '#5A605C', 3: '#70766F', 4: '#70766F' },
        dye: { DEFAULT: '#1A8A3F', deep: '#146E32', bright: '#46BC4B', tint: '#EAF6EC' },
        zari: { DEFAULT: '#B06A08', tint: '#FDF2DF' },
        alarm: { DEFAULT: '#D23B2D', tint: '#FDECEA' },
        amber: { DEFAULT: '#B06A08', tint: '#FDF2DF' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        bn: ['"Hind Siliguri"', 'Inter', 'sans-serif'],
        mono: ['"Spline Sans Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: { DEFAULT: '12px', xs: '6px', sm: '8px', md: '10px', lg: '16px', xl: '20px' },
      boxShadow: {
        sm: '0 1px 2px rgba(20,23,20,0.04), 0 1px 3px rgba(20,23,20,0.05)',
        DEFAULT: '0 1px 2px rgba(20,23,20,0.04), 0 4px 12px rgba(20,23,20,0.06)',
        lg: '0 2px 4px rgba(20,23,20,0.04), 0 12px 28px rgba(20,23,20,0.08)',
      },
      maxWidth: { page: '1240px', prose: '62ch' },
    },
  },
  plugins: [],
}

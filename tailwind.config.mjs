/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Tema light - Verde dominant cu accente solare
        'primary-light': '#16A34A', // Verde vibrant pentru energie regenerabilă
        'secondary-light': '#84CC16', // Verde lime energetic
        'accent-light': '#FCD34D', // Galben solar pentru accente
        'bg-light': '#F0FDF4', // Fundal verde foarte deschis
        'text-light': '#052E16', // Verde foarte închis pentru text
        'surface-light': '#DCFCE7', // Verde deschis pentru suprafețe
        'energy-light': '#FACC15', // Galben energie
        
        // Tema dark - Verde profund cu accente luminoase
        'primary-dark': '#4ADE80', // Verde luminos pentru dark mode
        'secondary-dark': '#A3E635', // Verde lime strălucitor
        'accent-dark': '#FDE047', // Galben solar luminos
        'bg-dark': '#052E16', // Verde foarte închis (eco-friendly)
        'text-dark': '#F0FDF4', // Verde foarte deschis pentru text
        'surface-dark': '#14532D', // Verde închis pentru suprafețe
        'energy-dark': '#FEF08A', // Galben energie deschis
      },
      backgroundImage: {
        'eco-gradient': 'linear-gradient(135deg, #16A34A 0%, #84CC16 100%)',
        'solar-gradient': 'linear-gradient(135deg, #84CC16 0%, #FCD34D 100%)',
      },
    },
  },
  plugins: [],
}
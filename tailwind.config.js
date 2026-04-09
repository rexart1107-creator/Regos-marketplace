/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#faf9f7',
        oat: '#dad4c8',
        oatLight: '#eee9df',
        coolBorder: '#e6e8ec',
        darkBorder: '#525a69',
        lightFrost: '#eff1f3',
        matcha300: '#84e7a5',
        matcha600: '#078a52',
        matcha800: '#02492a',
        slushie500: '#3bd3fd',
        slushie800: '#0089ad',
        lemon400: '#f8cc65',
        lemon500: '#fbbd41',
        lemon700: '#d08a11',
        lemon800: '#9d6a09',
        ube300: '#c1b0ff',
        ube800: '#43089f',
        ube900: '#32037d',
        pomegranate400: '#fc7981',
        blueberry800: '#01418d',
        warmSilver: '#9f9b93',
        warmCharcoal: '#55534e',
        darkCharcoal: '#333333',
      },
      fontFamily: {
        roobert: ['Roobert', 'Arial', 'sans-serif'],
        spacemono: ['Space Mono', 'monospace'],
      },
      borderRadius: {
        card: '24px',
        section: '40px',
        pill: '1584px',
      },
      boxShadow: {
        clay: '0px 1px 1px rgba(0,0,0,0.1), 0px -1px 1px rgba(0,0,0,0.04) inset, 0px -0.5px 1px rgba(0,0,0,0.05)',
        hard: '-7px 7px 0px 0px rgb(0,0,0)',
      },
    },
  },
  plugins: [],
};

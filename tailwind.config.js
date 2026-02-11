/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0E1022',
        ash: '#6A6F85',
        mist: '#F3F5FF',
        fog: '#E7E9F8',
        sky: '#7C9CFF',
        mint: '#66E1C5',
        coral: '#FF7A7A',
        sun: '#FFC857',
        royal: '#5B55FF'
      },
      fontFamily: {
        inter: ['Inter_400Regular'],
        interSemi: ['Inter_600SemiBold'],
        interBold: ['Inter_700Bold']
      }
    },
  },
  plugins: [],
};

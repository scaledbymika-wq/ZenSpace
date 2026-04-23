/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#f8faf8',
        surface: '#ffffff',
        'surface-lowest': '#ffffff',
        'surface-low': '#f2f4f2',
        'surface-container': '#eceeec',
        'surface-variant': '#e1e3e1',
        'on-surface': '#191c1b',
        'on-surface-variant': '#434840',
        outline: '#737970',
        'outline-variant': '#c3c8be',
        primary: '#769471',
        'primary-container': '#5f7c5b',
        'on-primary': '#ffffff',
        'on-primary-container': '#f7fff1',
        secondary: '#625e55',
        'secondary-container': '#e8e2d6',
        tertiary: '#3f6072',
        'tertiary-container': '#58798c',
      },
      fontFamily: {
        jakarta: ['PlusJakartaSans_400Regular'],
      },
      borderRadius: {
        md: '12px',
        lg: '24px',
      },
    },
  },
  plugins: [],
};


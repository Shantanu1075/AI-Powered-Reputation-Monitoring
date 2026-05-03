import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#185FA5',
        'primary-light': '#E6F1FB',
        'primary-dark': '#0C447C',
        'green-light': '#EAF3DE',
        'green-dark': '#3B6D11',
        'red-light': '#FCEBEB',
        'red-dark': '#A32D2D',
        'purple-light': '#EEEDFE',
        'purple-dark': '#3C3489',
        amber: '#BA7517',
        secondary: '#F8FAFC'
      },
      boxShadow: {
        card: '0 1px 2px rgba(0, 0, 0, 0.05)'
      }
    }
  },
  plugins: []
};

export default config;

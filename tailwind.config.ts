import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}'],
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({ '.break-anywhere': { 'overflow-wrap': 'anywhere' } });
    }),
  ],
};

export default config;

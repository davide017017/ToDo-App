import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}'],
  theme: {
    // Unico raggio dell'interfaccia: sostituisce tutta la scala predefinita.
    borderRadius: { DEFAULT: '4px' },
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({ '.break-anywhere': { 'overflow-wrap': 'anywhere' } });
    }),
  ],
};

export default config;

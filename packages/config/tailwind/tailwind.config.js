/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    '../../apps/web/src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../apps/admin/src/**/*.{js,ts,jsx,tsx}',
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#8e1d24',
          'primary-hover': '#73171d',
          secondary: '#0f172a',
          accent: '#c2410c'
        },
        surface: {
          DEFAULT: '#ffffff',
          subtle: '#f8fafc',
          muted: '#f1f5f9'
        },
        text: {
          primary: '#0f172a',
          secondary: '#64748b',
          muted: '#94a3b8'
        },
        border: {
          DEFAULT: '#e2e8f0',
          focus: '#8e1d24'
        },
        status: {
          success: '#16a34a',
          warning: '#d97706',
          error: '#dc2626'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif']
      }
    }
  },
  plugins: []
};

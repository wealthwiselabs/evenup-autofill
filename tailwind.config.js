/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F8F9FA',
        surface: '#FFFFFF',
        border: '#DEE2E6',
        'border-soft': '#E9ECEF',
        text: '#212529',
        'text-muted': '#6C757D',
        'brand-blue': '#0D6EFD',
        'brand-blue-2': '#4370F5',
        'doc-icon': '#6F42C1',
        'success-fg': '#198754',
        'success-bg': '#D1E7DD',
        'warning-fg': '#B8860B',
        'warning-bg': '#FFF3CD',
        'warning-strong': '#FD7E14',
        'danger-fg': '#DC3545',
        'danger-bg': '#F8D7DA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

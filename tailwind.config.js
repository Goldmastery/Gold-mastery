// Paleta de GOLD MASTERY: crema, bronce y espresso.
// Los colores salen de variables CSS definidas en el <style> de index.html
// (:root para las secciones claras y .theme-dark para las oscuras).
// Tras cambiar clases en index.html o esta configuración, ejecuta: npm run build:css
module.exports = {
  content: ['./index.html'],
  theme: {
        extend: {
          colors: {
            onyx: {
              950: 'rgb(var(--bg-950) / <alpha-value>)',
              900: 'rgb(var(--bg-900) / <alpha-value>)',
              850: 'rgb(var(--bg-850) / <alpha-value>)',
              800: 'rgb(var(--bg-800) / <alpha-value>)',
              700: 'rgb(var(--bg-700) / <alpha-value>)',
              600: 'rgb(var(--bg-600) / <alpha-value>)',
            },
            gold: {
              100: 'rgb(var(--ac-100) / <alpha-value>)',
              200: 'rgb(var(--ac-200) / <alpha-value>)',
              300: 'rgb(var(--ac-300) / <alpha-value>)',
              400: 'rgb(var(--ac-400) / <alpha-value>)',
              500: 'rgb(var(--ac-500) / <alpha-value>)',
              600: 'rgb(var(--ac-600) / <alpha-value>)',
              700: 'rgb(var(--ac-700) / <alpha-value>)',
            },
            ivory: {
              50: 'rgb(var(--tx-50) / <alpha-value>)',
              100: 'rgb(var(--tx-100) / <alpha-value>)',
              200: 'rgb(var(--tx-200) / <alpha-value>)',
              300: 'rgb(var(--tx-300) / <alpha-value>)',
              400: 'rgb(var(--tx-400) / <alpha-value>)',
            },
          },
          fontFamily: {
            serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
            sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
            brand: ['Cinzel', '"Cormorant Garamond"', 'Georgia', 'serif'],
          },
          boxShadow: {
            'gold': '0 0 0 1px rgb(var(--line) / 0.35), 0 30px 80px -20px rgb(var(--glow) / 0.25)',
            'gold-lg': '0 0 0 1px rgb(var(--line) / 0.5), 0 40px 120px -30px rgb(var(--glow) / 0.4)',
            'deep': '0 30px 70px -25px rgba(0,0,0,0.8)',
          }
        }
      }
};

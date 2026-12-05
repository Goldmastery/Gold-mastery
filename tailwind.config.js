// Paleta negro y oro de GOLD MASTERY.
// Tras cambiar clases en index.html o esta configuración, ejecuta: npm run build:css
module.exports = {
  content: ['./index.html'],
  theme: {
        extend: {
          colors: {
            onyx: {
              950: '#070605',  // Negro más profundo (barra superior, pie)
              900: '#0B0A08',  // Fondo principal
              850: '#100E0B',  // Secciones alternas
              800: '#16130F',  // Tarjetas
              700: '#201C16',  // Tarjetas elevadas / bordes
              600: '#2E281F',  // Divisores
            },
            gold: {
              100: '#FBF1D6',
              200: '#F4DFA6',
              300: '#E9C77A',  // Oro claro (titulares)
              400: '#D8AE5A',  // Oro principal
              500: '#C1954A',  // Oro envejecido
              600: '#9E7835',
              700: '#765726',
            },
            ivory: {
              50: '#FBF8F1',   // Texto principal
              100: '#EFE8DA',
              200: '#CFC6B5',  // Texto secundario
              300: '#A49A88',  // Texto terciario
              400: '#7B7366',  // Metadata
            }
          },
          fontFamily: {
            serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
            sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
          },
          boxShadow: {
            'gold': '0 0 0 1px rgba(216,174,90,0.35), 0 30px 80px -20px rgba(216,174,90,0.25)',
            'gold-lg': '0 0 0 1px rgba(216,174,90,0.5), 0 40px 120px -30px rgba(216,174,90,0.45)',
            'deep': '0 30px 70px -25px rgba(0,0,0,0.8)',
          }
        }
      }
};

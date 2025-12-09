/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      // Palette de couleurs GreenKidz basée sur Design Brain TASKY
      colors: {
        // Couleur principale (Primary - Vert GreenKidz)
        primary: {
          50: '#E6F5F0',
          100: '#CCE8E1',
          200: '#99D1C3',
          300: '#66BAA5',
          400: '#33A387',
          500: '#024F38', // Couleur principale GreenKidz
          600: '#023F2D',
          700: '#012F22',
          800: '#012016',
          900: '#00100B',
        },
        
        // Couleurs neutres (Dark) - Inspiré TASKY
        dark: {
          50: '#F7F7F7',
          100: '#E3E3E3',
          200: '#C8C8C8',
          300: '#A4A4A4',
          400: '#818181',
          500: '#666666',
          600: '#515151',
          700: '#434343',
          800: '#383838',
          900: '#1A1A1A', // Texte principal
        },
        
        // Couleurs sémantiques
        success: '#10B981',  // Vert pour succès
        warning: '#F59E0B',  // Orange pour avertissement
        error: '#EF4444',    // Rouge pour erreur
        info: '#3B82F6',     // Bleu pour information
      },
      
      // Typographie - Inter (Google Fonts)
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      
      // Échelle typographique adaptée
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],      // 12px
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],  // 14px
        'base': ['1rem', { lineHeight: '1.5rem' }],     // 16px
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],  // 18px
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],   // 20px
        '2xl': ['1.5rem', { lineHeight: '2rem' }],      // 24px
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],   // 36px
      },
      
      // Espacements - Cohérents avec Design Brain
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      
      // Border Radius - Cohérents avec Design Brain
      borderRadius: {
        'DEFAULT': '0.25rem',  // 4px - défaut pour boutons, inputs
        'sm': '0.125rem',      // 2px
        'md': '0.375rem',      // 6px
        'lg': '0.5rem',        // 8px
        'xl': '0.75rem',       // 12px
        '2xl': '1rem',         // 16px
      },
      
      // Ombres - Inspiré Design Brain TASKY
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'DEFAULT': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      },
      
      // Transitions - Cohérentes
      transitionDuration: {
        'DEFAULT': '200ms',
      },
      
      transitionTimingFunction: {
        'DEFAULT': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      
      // Animations personnalisées
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
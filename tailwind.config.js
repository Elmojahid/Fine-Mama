tailwind.config = {
    theme: {
        extend: {
            colors: {
                'mama-gold': '#C9A962',
                'mama-gold-light': '#E5D4A1',
                'mama-gold-dark': '#9A7B3D',
                'mama-terracotta': '#C75B39',
                'mama-terracotta-light': '#E07A5F',
                'mama-deep': '#1A1A2E',
                'mama-navy': '#16213E',
                'mama-cream': '#F5F0E8',
                'mama-sand': '#E8DCC4',
            },
            fontFamily: {
                'serif': ['Cormorant Garamond', 'serif'],
                'sans': ['Montserrat', 'sans-serif'],
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'fade-up': 'fadeUp 0.8s ease-out forwards',
                'slide-in-right': 'slideInRight 0.8s ease-out forwards',
                'scale-in': 'scaleIn 0.6s ease-out forwards',
                'spin-slow': 'spin 20s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                fadeUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideInRight: {
                    '0%': { opacity: '0', transform: 'translateX(50px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.9)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
            },
        },
    },
}

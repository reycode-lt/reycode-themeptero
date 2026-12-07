const colors = require('tailwindcss/colors');

module.exports = {
    content: [
        './resources/scripts/**/*.{js,ts,tsx}',
    ],

    theme: {
        extend: {
            fontFamily: {
                header: ['"Nunito"', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
                sans: ['"Nunito"', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
            },

            colors: {
                ...colors,

                black: '#17130c',

                primary: colors.amber,

                gray: colors.gray,

                neutral: colors.neutral,
            },

            fontSize: {
                '2xs': '0.625rem',
            },

            transitionDuration: {
                250: '250ms',
            },

            boxShadow: {
                glass: '0 8px 32px rgba(2, 6, 23, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.25)',
                'glass-lg': '0 16px 48px rgba(2, 6, 23, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
            },

            borderColor: theme => ({
                default: theme('colors.neutral.400', 'currentColor'),
            }),

        },

    },

    plugins: [
        require('@tailwindcss/line-clamp'),

        require('@tailwindcss/forms')({
            strategy: 'class',
        }),

    ]

};

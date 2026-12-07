const colors = require('tailwindcss/colors');

const gray = {
    50: '#fffdf4',
    100: '#f8e9bd',
    200: '#f3dd9a',
    300: '#e8c96a',
    400: '#d9b64a',
    500: '#b8933a',
    600: '#8a6d2b',
    700: '#5c4a22',
    800: '#3a2f1a',
    900: '#241c0e',
};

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

                gray: gray,

                neutral: gray,

                comic: {
                    yellow: '#ffd23f',
                    cream: '#f8e9bd',
                    red: '#e63946',
                },
            },

            fontSize: {
                '2xs': '0.625rem',
            },

            transitionDuration: {
                250: '250ms',
            },

            boxShadow: {
                comic: '4px 4px 0 #17130c',
                'comic-lg': '6px 6px 0 #17130c',
                'comic-sm': '2px 2px 0 #17130c',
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

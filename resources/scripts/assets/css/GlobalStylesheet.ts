import tw from 'twin.macro';

import { createGlobalStyle } from 'styled-components/macro';

// @ts-expect-error untyped font file
import font from '@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2';

export default createGlobalStyle`
    @font-face {
        font-family: 'Nunito';
        font-style: normal;
        font-display: swap;
        font-weight: 200 1000;
        src: url(${font}) format('woff2-variations');
        unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;
    }

    body {
        ${tw`font-sans text-neutral-200`};
        letter-spacing: 0.015em;
        background-color: #0b1026;
        background-image:
            radial-gradient(ellipse 80% 50% at 20% -10%, rgba(124, 58, 237, 0.45), transparent),
            radial-gradient(ellipse 60% 50% at 85% 10%, rgba(34, 211, 238, 0.3), transparent),
            radial-gradient(ellipse 70% 60% at 80% 100%, rgba(236, 72, 153, 0.28), transparent),
            radial-gradient(ellipse 60% 50% at 10% 90%, rgba(59, 130, 246, 0.3), transparent);
        background-attachment: fixed;
    }

    h1, h2, h3, h4, h5, h6 {
        ${tw`font-medium tracking-normal font-header`};
    }

    p {
        ${tw`text-neutral-200 leading-snug font-sans`};
    }

    form {
        ${tw`m-0`};
    }

    textarea, select, input, button, button:focus, button:focus-visible {
        ${tw`outline-none`};
    }

    input[type=number]::-webkit-outer-spin-button,
    input[type=number]::-webkit-inner-spin-button {
        -webkit-appearance: none !important;
        margin: 0;
    }

    input[type=number] {
        -moz-appearance: textfield !important;
    }

    ::-webkit-scrollbar {
        background: none;
        width: 16px;
        height: 16px;
    }

    ::-webkit-scrollbar-thumb {
        border: solid 0 rgb(0 0 0 / 0%);
        border-right-width: 4px;
        border-left-width: 4px;
        -webkit-border-radius: 9px 4px;
        -webkit-box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.3), inset 0 0 0 4px rgba(255, 255, 255, 0.15);
    }

    ::-webkit-scrollbar-track-piece {
        margin: 4px 0;
    }

    ::-webkit-scrollbar-thumb:horizontal {
        border-right-width: 0;
        border-left-width: 0;
        border-top-width: 4px;
        border-bottom-width: 4px;
        -webkit-border-radius: 4px 9px;
    }

    ::-webkit-scrollbar-corner {
        background: transparent;
    }
`;

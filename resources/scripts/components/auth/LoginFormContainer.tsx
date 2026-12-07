import React, { forwardRef } from 'react';

import { Form } from 'formik';

import styled from 'styled-components/macro';

import { breakpoint } from '@/theme';

import FlashMessageRender from '@/components/FlashMessageRender';

import tw from 'twin.macro';

type Props = React.DetailedHTMLProps<React.FormHTMLAttributes<HTMLFormElement>, HTMLFormElement> & {
    title?: string;
};

const Container = styled.div`
    ${breakpoint('sm')`
        ${tw`w-4/5 mx-auto`}
    `};

    ${breakpoint('md')`
        ${tw`p-10`}
    `};

    ${breakpoint('lg')`
        ${tw`w-3/5`}
    `};

    ${breakpoint('xl')`
        ${tw`w-full`}
        max-width: 700px;
    `};
`;

export default forwardRef<HTMLFormElement, Props>(({ title, ...props }, ref) => (
    <Container>
        {title && <h2 css={tw`text-3xl text-center text-white font-medium py-4`}>{title}</h2>}

        <FlashMessageRender css={tw`mb-2 px-1`} />

        <Form {...props} ref={ref}>
            <div
                css={tw`md:flex w-full bg-white/10 backdrop-blur-2xl border border-white/25 shadow-glass rounded-3xl p-6 md:p-8 gap-6 items-center mx-1`}
            >
                <div css={tw`flex-none select-none mb-6 md:mb-0`}>
                    <div
                        css={tw`block w-48 md:w-56 mx-auto bg-white/10 border border-white/30 shadow-glass rounded-2xl px-4 py-6 text-center`}
                    >
                        <span css={tw`font-header font-medium text-3xl text-white`}>
                            ReyCode<span css={tw`text-yellow-200`}>DGTL</span>
                        </span>
                        <p css={tw`text-white/60 text-xs tracking-widest uppercase mt-2`}>Pterodactyl Panel</p>
                    </div>
                </div>

                <div css={tw`flex-1`}>{props.children}</div>
            </div>
        </Form>

        <p css={tw`text-center text-neutral-400 text-xs mt-4`}>
            Butuh bantuan? Chat WhatsApp{' '}
            <a
                rel={'noopener nofollow noreferrer'}
                href={'https://wa.me/6281260512743'}
                target={'_blank'}
                css={tw`text-green-400 underline hover:text-green-300`}
            >
                6281260512743
            </a>
        </p>
        <p css={tw`text-center text-neutral-400 text-xs mt-2`}>
            &copy; 2015 - {new Date().getFullYear()}&nbsp;
            <a
                rel={'noopener nofollow noreferrer'}
                href={'https://pterodactyl.io'}
                target={'_blank'}
                css={tw`no-underline text-neutral-400 hover:text-white`}
            >
                Pterodactyl Software
            </a>
        </p>
    </Container>
));

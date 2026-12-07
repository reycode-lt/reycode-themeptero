import React, { forwardRef } from 'react';

import { Form } from 'formik';

import styled from 'styled-components/macro';

import FlashMessageRender from '@/components/FlashMessageRender';

import tw from 'twin.macro';

type Props = React.DetailedHTMLProps<React.FormHTMLAttributes<HTMLFormElement>, HTMLFormElement> & {
    title?: string;
};

const Container = styled.div`
    ${tw`w-full max-w-md mx-auto px-4`};
`;

export default forwardRef<HTMLFormElement, Props>(({ title, ...props }, ref) => (
    <Container>
        <FlashMessageRender css={tw`mb-4 px-1`} />

        <Form {...props} ref={ref}>
            <div css={tw`w-full bg-white/10 backdrop-blur-2xl border border-white/25 shadow-glass rounded-3xl p-8`}>
                <div css={tw`text-center select-none`}>
                    <span css={tw`font-header font-medium text-3xl text-white`}>
                        ReyCode<span css={tw`text-yellow-200`}>DGTL</span>
                    </span>
                    <p css={tw`text-white/60 text-xs tracking-widest uppercase mt-2`}>Pterodactyl Panel</p>
                </div>

                {title && <h2 css={tw`text-xl text-center text-white font-semibold mt-6`}>{title}</h2>}

                <div css={tw`mt-6`}>{props.children}</div>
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

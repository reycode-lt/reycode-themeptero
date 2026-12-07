import React from 'react';
import styled, { css } from 'styled-components/macro';
import tw from 'twin.macro';
import Spinner from '@/components/elements/Spinner';

interface Props {
    isLoading?: boolean;
    size?: 'xsmall' | 'small' | 'large' | 'xlarge';
    color?: 'green' | 'red' | 'primary' | 'grey';
    isSecondary?: boolean;
}

const ButtonStyle = styled.button<Omit<Props, 'isLoading'>>`
    ${tw`relative inline-block rounded-full p-2 uppercase tracking-wide text-sm font-semibold transition-all duration-150 border`};

    ${(props) =>
        ((!props.isSecondary && !props.color) || props.color === 'primary') &&
        css<Props>`
            ${(props) =>
                !props.isSecondary &&
                tw`bg-gradient-to-r from-violet-600 to-cyan-500 border-transparent text-white shadow-lg`};

            &:hover:not(:disabled) {
                ${tw`brightness-110`};
            }
        `};

    ${(props) =>
        props.color === 'grey' &&
        css`
            ${tw`border-white/25 bg-white/10 text-white`};

            &:hover:not(:disabled) {
                ${tw`bg-white/20 border-white/40`};
            }
        `};

    ${(props) =>
        props.color === 'green' &&
        css<Props>`
            ${tw`border-green-400/60 bg-green-500/80 text-white`};

            &:hover:not(:disabled) {
                ${tw`bg-green-500 border-green-400`};
            }

            ${(props) =>
                props.isSecondary &&
                css`
                    &:active:not(:disabled) {
                        ${tw`bg-green-500 border-green-400`};
                    }
                `};
        `};

    ${(props) =>
        props.color === 'red' &&
        css<Props>`
            ${tw`border-red-400/60 bg-red-500/80 text-white`};

            &:hover:not(:disabled) {
                ${tw`bg-red-500 border-red-400`};
            }

            ${(props) =>
                props.isSecondary &&
                css`
                    &:active:not(:disabled) {
                        ${tw`bg-red-500 border-red-400`};
                    }
                `};
        `};

    ${(props) => props.size === 'xsmall' && tw`px-2 py-1 text-xs`};
    ${(props) => (!props.size || props.size === 'small') && tw`px-4 py-2`};
    ${(props) => props.size === 'large' && tw`p-4 text-sm`};
    ${(props) => props.size === 'xlarge' && tw`p-4 w-full`};

    ${(props) =>
        props.isSecondary &&
        css<Props>`
            ${tw`border-white/25 bg-transparent text-white/90`};

            &:hover:not(:disabled) {
                ${tw`border-white/40 bg-white/10 text-white`};
                ${(props) => props.color === 'red' && tw`bg-red-500/80 border-red-400/60 text-white`};
                ${(props) =>
                    props.color === 'primary' &&
                    tw`bg-gradient-to-r from-violet-600 to-cyan-500 border-transparent text-white`};
                ${(props) => props.color === 'green' && tw`bg-green-500/80 border-green-400/60 text-white`};
            }
        `};

    &:disabled {
        opacity: 0.55;
        cursor: default;
    }
`;

type ComponentProps = Omit<JSX.IntrinsicElements['button'], 'ref' | keyof Props> & Props;

const Button: React.FC<ComponentProps> = ({ children, isLoading, ...props }) => (
    <ButtonStyle {...props}>
        {isLoading && (
            <div css={tw`flex absolute justify-center items-center w-full h-full left-0 top-0`}>
                <Spinner size={'small'} />
            </div>
        )}
        <span css={isLoading ? tw`text-transparent` : undefined}>{children}</span>
    </ButtonStyle>
);

type LinkProps = Omit<JSX.IntrinsicElements['a'], 'ref' | keyof Props> & Props;

const LinkButton: React.FC<LinkProps> = (props) => <ButtonStyle as={'a'} {...props} />;

export { LinkButton, ButtonStyle };
export default Button;

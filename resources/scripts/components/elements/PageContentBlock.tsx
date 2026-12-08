import React, { useEffect } from 'react';

import ContentContainer from '@/components/elements/ContentContainer';

import { CSSTransition } from 'react-transition-group';

import tw from 'twin.macro';

import FlashMessageRender from '@/components/FlashMessageRender';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

export interface PageContentBlockProps {
    title?: string;
    className?: string;
    showFlashKey?: string;
}

const PageContentBlock: React.FC<PageContentBlockProps> = ({ title, showFlashKey, className, children }) => {
    useEffect(() => {
        if (title) {
            document.title = title;
        }
    }, [title]);

    return (
        <CSSTransition timeout={150} classNames={'fade'} appear in>
            <>
                <ContentContainer css={tw`my-4 sm:my-10`} className={className}>
                    {showFlashKey && <FlashMessageRender byKey={showFlashKey} css={tw`mb-4`} />}
                    {children}
                </ContentContainer>
                <ContentContainer css={tw`mb-4`}>
                    <p css={tw`text-center text-neutral-400 text-xs mb-2`}>
                        Butuh bantuan? Chat WhatsApp kami{' '}
                        <a
                            rel={'noopener nofollow noreferrer'}
                            href={'https://wa.me/6281260512743'}
                            target={'_blank'}
                            aria-label={'Chat WhatsApp'}
                            css={tw`text-green-400 hover:text-green-300 no-underline`}
                        >
                            <FontAwesomeIcon icon={faWhatsapp} css={tw`text-sm`} />
                        </a>
                    </p>
                    <p css={tw`text-center text-neutral-400 text-xs`}>
                        <a
                            rel={'noopener nofollow noreferrer'}
                            href={'https://pterodactyl.io'}
                            target={'_blank'}
                            css={tw`no-underline text-neutral-400 hover:text-white`}
                        >
                            Pterodactyl&reg;
                        </a>
                        &nbsp;&copy; 2015 - {new Date().getFullYear()}
                    </p>
                </ContentContainer>
            </>
        </CSSTransition>
    );
};

export default PageContentBlock;

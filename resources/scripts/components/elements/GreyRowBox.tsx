import styled from 'styled-components/macro';

import tw from 'twin.macro';

export default styled.div<{ $hoverable?: boolean }>`
    ${tw`flex rounded-lg no-underline text-black items-center bg-comic-cream p-4 border-[3px] border-black shadow-comic transition-all duration-150 overflow-hidden`};

    ${(props) => props.$hoverable !== false && tw`hover:shadow-comic-lg`};

    & .icon {
        ${tw`rounded-full w-16 flex items-center justify-center bg-comic-yellow border-[3px] border-black p-3`};
    }
`;

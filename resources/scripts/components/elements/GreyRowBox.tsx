import styled from 'styled-components/macro';

import tw from 'twin.macro';

export default styled.div<{ $hoverable?: boolean }>`
    ${tw`flex rounded-2xl no-underline text-white items-center bg-white/10 backdrop-blur-xl p-4 border border-white/25 shadow-glass transition-all duration-150 overflow-hidden`};

    ${(props) => props.$hoverable !== false && tw`hover:bg-white/20`};

    & .icon {
        ${tw`rounded-full w-16 flex items-center justify-center bg-white/10 border border-white/30 p-3 text-white`};
    }
`;

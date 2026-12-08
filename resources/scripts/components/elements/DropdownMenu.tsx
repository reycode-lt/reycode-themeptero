import React, { createRef } from 'react';
import { createPortal } from 'react-dom';
import styled from 'styled-components/macro';
import tw from 'twin.macro';
import Fade from '@/components/elements/Fade';

interface Props {
    children: React.ReactNode;
    renderToggle: (onClick: (e: React.MouseEvent<any, MouseEvent>) => void) => React.ReactChild;
}

export const DropdownButtonRow = styled.button<{ danger?: boolean }>`
    ${tw`p-2 flex items-center rounded w-full text-white/80`};
    transition: 150ms all ease;

    &:hover {
        ${(props) => (props.danger ? tw`text-red-300 bg-red-500/20` : tw`text-white bg-white/10`)};
    }
`;

interface State {
    posX: number;
    visible: boolean;
}

class DropdownMenu extends React.PureComponent<Props, State> {
    menu = createRef<HTMLDivElement>();
    wrapper = createRef<HTMLDivElement>();

    state: State = {
        posX: 0,
        visible: false,
    };

    componentWillUnmount() {
        this.removeListeners();
    }

    componentDidUpdate(prevProps: Readonly<Props>, prevState: Readonly<State>) {
        const menu = this.menu.current;

        if (this.state.visible && !prevState.visible && menu) {
            document.addEventListener('click', this.windowListener);
            document.addEventListener('contextmenu', this.contextMenuListener);

            const rect = this.wrapper.current?.getBoundingClientRect();
            let top = rect ? rect.bottom : 0;
            if (rect && rect.bottom + menu.clientHeight > window.innerHeight) {
                top = Math.max(8, rect.top - menu.clientHeight);
            }
            menu.style.top = `${Math.round(top)}px`;

            const left = Math.min(
                Math.max(8, this.state.posX - menu.clientWidth),
                window.innerWidth - menu.clientWidth - 8
            );
            menu.style.left = `${Math.round(left)}px`;
        }

        if (!this.state.visible && prevState.visible) {
            this.removeListeners();
        }
    }

    removeListeners = () => {
        document.removeEventListener('click', this.windowListener);
        document.removeEventListener('contextmenu', this.contextMenuListener);
    };

    onClickHandler = (e: React.MouseEvent<any, MouseEvent>) => {
        e.preventDefault();
        this.triggerMenu(e.clientX);
    };

    contextMenuListener = () => this.setState({ visible: false });

    windowListener = (e: MouseEvent) => {
        const menu = this.menu.current;

        if (e.button === 2 || !this.state.visible || !menu) {
            return;
        }

        if (e.target === menu || menu.contains(e.target as Node)) {
            return;
        }

        if (e.target !== menu && !menu.contains(e.target as Node)) {
            this.setState({ visible: false });
        }
    };

    triggerMenu = (posX: number) =>
        this.setState((s) => ({
            posX: !s.visible ? posX : s.posX,
            visible: !s.visible,
        }));

    render() {
        return (
            <div ref={this.wrapper}>
                {this.props.renderToggle(this.onClickHandler)}
                {createPortal(
                    <Fade timeout={150} in={this.state.visible} unmountOnExit>
                        <div
                            ref={this.menu}
                            onClick={(e) => {
                                e.stopPropagation();
                                this.setState({ visible: false });
                            }}
                            style={{ width: '12rem' }}
                            css={tw`fixed bg-slate-900 p-2 rounded-2xl border border-white/25 shadow-glass text-white z-50`}
                        >
                            {this.props.children}
                        </div>
                    </Fade>,
                    document.body
                )}
            </div>
        );
    }
}

export default DropdownMenu;

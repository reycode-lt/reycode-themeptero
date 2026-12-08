import React, { useEffect, useState } from 'react';

import { Server } from '@/api/server/getServer';

import getServers from '@/api/getServers';

import ServerRow from '@/components/dashboard/ServerRow';

import Spinner from '@/components/elements/Spinner';

import PageContentBlock from '@/components/elements/PageContentBlock';

import Modal from '@/components/elements/Modal';

import useFlash from '@/plugins/useFlash';

import { useStoreState } from 'easy-peasy';

import { usePersistedState } from '@/plugins/usePersistedState';

import Switch from '@/components/elements/Switch';

import tw from 'twin.macro';

import useSWR from 'swr';

import { PaginatedResult } from '@/api/http';

import Pagination from '@/components/elements/Pagination';

import { useLocation } from 'react-router-dom';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

import { faInfoCircle } from '@fortawesome/free-solid-svg-icons';

export default () => {
    const { search } = useLocation();

    const defaultPage = Number(new URLSearchParams(search).get('page') || '1');

    const [page, setPage] = useState(!isNaN(defaultPage) && defaultPage > 0 ? defaultPage : 1);

    const [showAbout, setShowAbout] = useState(false);

    const { clearFlashes, clearAndAddHttpError } = useFlash();

    const uuid = useStoreState((state) => state.user.data!.uuid);

    const username = useStoreState((state) => state.user.data!.username);

    const rootAdmin = useStoreState((state) => state.user.data!.rootAdmin);

    const hour = new Date().getHours();
    const greeting =
        hour >= 5 && hour < 11
            ? 'selamat pagi'
            : hour >= 11 && hour < 15
            ? 'selamat siang'
            : hour >= 15 && hour < 19
            ? 'selamat sore'
            : 'selamat malam';

    const [showOnlyAdmin, setShowOnlyAdmin] = usePersistedState(`${uuid}:show_all_servers`, false);

    const { data: servers, error } = useSWR<PaginatedResult<Server>>(
        ['/api/client/servers', showOnlyAdmin && rootAdmin, page],
        () => getServers({ page, type: showOnlyAdmin && rootAdmin ? 'admin' : undefined })
    );

    useEffect(() => {
        setPage(1);
    }, [showOnlyAdmin]);

    useEffect(() => {
        if (!servers) return;

        if (servers.pagination.currentPage > 1 && !servers.items.length) {
            setPage(1);
        }
    }, [servers?.pagination.currentPage]);

    useEffect(() => {
        window.history.replaceState(null, document.title, `/${page <= 1 ? '' : `?page=${page}`}`);
    }, [page]);

    useEffect(() => {
        if (error) clearAndAddHttpError({ key: 'dashboard', error });

        if (!error) clearFlashes('dashboard');
    }, [error]);

    return (
        <PageContentBlock title={'Dashboard'} showFlashKey={'dashboard'}>
            <div css={tw`mb-4 bg-white/10 backdrop-blur-2xl border border-white/25 shadow-glass rounded-3xl px-6 py-5`}>
                <div css={tw`flex flex-wrap items-center gap-3`}>
                    <h1 css={tw`text-2xl font-header font-medium text-white`}>
                        Halo, {greeting}, {username}!
                    </h1>
                    <span
                        css={tw`bg-white/10 text-white text-sm font-bold border border-white/30 backdrop-blur-xl rounded-full px-4 py-1`}
                    >
                        {rootAdmin ? 'Admin' : 'User'}
                    </span>
                </div>
            </div>

            <div css={tw`mb-4 grid gap-4 sm:grid-cols-2`}>
                <div css={tw`bg-white/10 backdrop-blur-2xl border border-white/25 shadow-glass rounded-3xl px-6 py-5`}>
                    <p css={tw`text-xs uppercase tracking-widest text-neutral-300`}>Butuh Bantuan?</p>
                    <p css={tw`text-lg font-header font-medium text-white mt-1`}>Chat WhatsApp kami</p>
                    <a
                        href={'https://wa.me/6281260512743'}
                        target={'_blank'}
                        rel={'noopener nofollow noreferrer'}
                        aria-label={'Chat WhatsApp'}
                        css={tw`mt-3 inline-flex items-center justify-center w-12 h-12 bg-green-500/80 hover:bg-green-500 text-white border border-green-400/40 backdrop-blur-xl rounded-full no-underline transition-colors duration-150`}
                    >
                        <FontAwesomeIcon icon={faWhatsapp} css={tw`text-2xl`} />
                    </a>
                </div>
                <button
                    type={'button'}
                    onClick={() => setShowAbout(true)}
                    css={tw`text-left bg-white/10 hover:bg-white/20 backdrop-blur-2xl border border-white/25 shadow-glass rounded-3xl px-6 py-5 cursor-pointer transition-colors duration-150`}
                >
                    <p css={tw`text-xs uppercase tracking-widest text-neutral-300`}>Tentang</p>
                    <p css={tw`text-lg font-header font-medium text-white mt-1`}>
                        <FontAwesomeIcon icon={faInfoCircle} css={tw`mr-2 text-neutral-300`} />
                        ReyCodeDGTL
                    </p>
                    <p css={tw`text-sm text-neutral-300 mt-1`}>Klik untuk lihat info panel</p>
                </button>
            </div>

            <Modal visible={showAbout} onDismissed={() => setShowAbout(false)} appear>
                <div css={tw`text-center px-2 py-4`}>
                    <h2 css={tw`text-2xl font-header font-medium text-white`}>
                        ReyCode <span css={tw`text-yellow-200`}>DGTL</span>
                    </h2>
                    <p css={tw`text-sm text-neutral-300 mt-3`}>
                        Panel untuk mengelola server game dan aplikasi kamu.
                    </p>
                    <p css={tw`text-sm text-neutral-300 mt-1`}>Butuh bantuan? Chat WhatsApp kami.</p>
                    <a
                        href={'https://wa.me/6281260512743'}
                        target={'_blank'}
                        rel={'noopener nofollow noreferrer'}
                        aria-label={'Chat WhatsApp'}
                        css={tw`mt-4 inline-flex items-center justify-center w-12 h-12 bg-green-500/80 hover:bg-green-500 text-white border border-green-400/40 backdrop-blur-xl rounded-full no-underline transition-colors duration-150`}
                    >
                        <FontAwesomeIcon icon={faWhatsapp} css={tw`text-2xl`} />
                    </a>
                </div>
            </Modal>

            {rootAdmin && (
                <div css={tw`mb-2 flex justify-end items-center`}>
                    <p css={tw`uppercase text-xs text-neutral-400 mr-2`}>
                        {showOnlyAdmin ? "Showing others' servers" : 'Showing your servers'}
                    </p>

                    <Switch
                        name={'show_all_servers'}
                        defaultChecked={showOnlyAdmin}
                        onChange={() => setShowOnlyAdmin((s) => !s)}
                    />
                </div>
            )}

            {!servers ? (
                <Spinner centered size={'large'} />
            ) : (
                <Pagination data={servers} onPageSelect={setPage}>
                    {({ items }) =>
                        items.length > 0 ? (
                            items.map((server, index) => (
                                <ServerRow key={server.uuid} server={server} css={index > 0 ? tw`mt-2` : undefined} />
                            ))
                        ) : (
                            <p css={tw`text-center text-sm text-neutral-400`}>
                                {showOnlyAdmin
                                    ? 'There are no other servers to display.'
                                    : 'There are no servers associated with your account.'}
                            </p>
                        )
                    }
                </Pagination>
            )}
        </PageContentBlock>
    );
};

import React, { useEffect, useState } from 'react';

import { Server } from '@/api/server/getServer';

import getServers from '@/api/getServers';

import ServerRow from '@/components/dashboard/ServerRow';

import Spinner from '@/components/elements/Spinner';

import PageContentBlock from '@/components/elements/PageContentBlock';

import useFlash from '@/plugins/useFlash';

import { useStoreState } from 'easy-peasy';

import { usePersistedState } from '@/plugins/usePersistedState';

import Switch from '@/components/elements/Switch';

import tw from 'twin.macro';

import useSWR from 'swr';

import { PaginatedResult } from '@/api/http';

import Pagination from '@/components/elements/Pagination';

import { useLocation } from 'react-router-dom';

export default () => {
    const { search } = useLocation();

    const defaultPage = Number(new URLSearchParams(search).get('page') || '1');

    const [page, setPage] = useState(!isNaN(defaultPage) && defaultPage > 0 ? defaultPage : 1);

    const { clearFlashes, clearAndAddHttpError } = useFlash();

    const uuid = useStoreState((state) => state.user.data!.uuid);

    const rootAdmin = useStoreState((state) => state.user.data!.rootAdmin);

    const customBackground = useStoreState((state) => state.settings.data?.background);

    useEffect(() => {
        if (customBackground) return;

        document.body.style.backgroundColor = '#f8e9bd';
        document.body.style.backgroundImage = 'radial-gradient(rgba(58, 47, 26, 0.08) 1.5px, transparent 1.5px)';
        document.body.style.backgroundSize = '14px 14px';

        return () => {
            document.body.style.backgroundColor = '';
            document.body.style.backgroundImage = '';
            document.body.style.backgroundSize = '';
        };
    }, [customBackground]);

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
            <div css={tw`mb-4 bg-comic-yellow border-[3px] border-black shadow-comic rounded-lg px-6 py-4`}>
                <h1 css={tw`text-2xl font-header font-medium text-black`}>Dashboard</h1>
                <p css={tw`text-sm text-black`}>Your servers at a glance.</p>
            </div>

            {rootAdmin && (
                <div css={tw`mb-2 flex justify-end items-center`}>
                    <p css={tw`uppercase text-xs text-neutral-700 mr-2`}>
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
                            <p css={tw`text-center text-sm text-neutral-700`}>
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

import React, { lazy, useEffect } from 'react';

import { hot } from 'react-hot-loader/root';

import { Route, Router, Switch } from 'react-router-dom';

import { StoreProvider, useStoreState } from 'easy-peasy';

import { store } from '@/state';

import { SiteSettings } from '@/state/settings';

import ProgressBar from '@/components/elements/ProgressBar';

import { NotFound } from '@/components/elements/ScreenBlock';

import tw from 'twin.macro';

import GlobalStylesheet from '@/assets/css/GlobalStylesheet';

import { history } from '@/components/history';

import { setupInterceptors } from '@/api/interceptors';

import AuthenticatedRoute from '@/components/elements/AuthenticatedRoute';

import { ServerContext } from '@/state/server';

import '@/assets/tailwind.css';

import Spinner from '@/components/elements/Spinner';

const DashboardRouter = lazy(() => import(/* webpackChunkName: "dashboard" */ '@/routers/DashboardRouter'));

const ServerRouter = lazy(() => import(/* webpackChunkName: "server" */ '@/routers/ServerRouter'));

const AuthenticationRouter = lazy(() => import(/* webpackChunkName: "auth" */ '@/routers/AuthenticationRouter'));

interface ExtendedWindow extends Window {
    SiteConfiguration?: SiteSettings;

    PterodactylUser?: {
        uuid: string;

        username: string;

        email: string;

        /* eslint-disable camelcase */

        root_admin: boolean;

        use_totp: boolean;

        language: string;

        updated_at: string;

        created_at: string;

        /* eslint-enable camelcase */
    };
}

setupInterceptors(history);

const isVideoBackground = (url: string) => /\.(mp4|webm|mov)(\?.*)?$/i.test(url);

const ThemeBackground = () => {
    const background = useStoreState((state) => state.settings.data?.background);

    useEffect(() => {
        if (!background) return;

        if (isVideoBackground(background)) {
            const video = document.createElement('video');
            video.src = background;
            video.autoplay = true;
            video.muted = true;
            video.loop = true;
            video.playsInline = true;
            video.style.position = 'fixed';
            video.style.inset = '0';
            video.style.width = '100%';
            video.style.height = '100%';
            video.style.objectFit = 'cover';
            video.style.zIndex = '-1';
            video.style.pointerEvents = 'none';
            document.body.appendChild(video);
            video.play().catch(() => undefined);

            return () => {
                video.remove();
            };
        }

        document.body.style.backgroundImage = `url("${background}")`;
        document.body.style.backgroundSize = 'cover';
        document.body.style.backgroundPosition = 'center';
        document.body.style.backgroundAttachment = 'fixed';

        return () => {
            document.body.style.backgroundImage = '';
            document.body.style.backgroundSize = '';
            document.body.style.backgroundPosition = '';
            document.body.style.backgroundAttachment = '';
        };
    }, [background]);

    return null;
};

const App = () => {
    const { PterodactylUser, SiteConfiguration } = window as ExtendedWindow;

    if (PterodactylUser && !store.getState().user.data) {
        store.getActions().user.setUserData({
            uuid: PterodactylUser.uuid,

            username: PterodactylUser.username,

            email: PterodactylUser.email,

            language: PterodactylUser.language,

            rootAdmin: PterodactylUser.root_admin,

            useTotp: PterodactylUser.use_totp,

            createdAt: new Date(PterodactylUser.created_at),

            updatedAt: new Date(PterodactylUser.updated_at),
        });
    }

    if (!store.getState().settings.data) {
        store.getActions().settings.setSettings(SiteConfiguration!);
    }

    return (
        <>
            <GlobalStylesheet />

            <StoreProvider store={store}>
                <ThemeBackground />

                <ProgressBar />

                <div css={tw`mx-auto w-auto`}>
                    <Router history={history}>
                        <Switch>
                            <Route path={'/auth'}>
                                <Spinner.Suspense>
                                    <AuthenticationRouter />
                                </Spinner.Suspense>
                            </Route>

                            <AuthenticatedRoute path={'/server/:id'}>
                                <Spinner.Suspense>
                                    <ServerContext.Provider>
                                        <ServerRouter />
                                    </ServerContext.Provider>
                                </Spinner.Suspense>
                            </AuthenticatedRoute>

                            <AuthenticatedRoute path={'/'}>
                                <Spinner.Suspense>
                                    <DashboardRouter />
                                </Spinner.Suspense>
                            </AuthenticatedRoute>

                            <Route path={'*'}>
                                <NotFound />
                            </Route>
                        </Switch>
                    </Router>
                </div>
            </StoreProvider>
        </>
    );
};

export default hot(App);

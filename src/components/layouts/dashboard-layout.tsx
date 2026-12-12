import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Bell } from 'lucide-react';
import storage from '@/services/storage';
import { SidebarProvider } from '@/components/ui/Sidebar';
import AppSidebar from '../base/navigation/side-nav';
import NotificationsPanel from '@/components/navigation/notifications-panel';
import { Toaster } from '@/components/ui/Sonner';
import { cn } from '@/lib/cn';
import useContextType from '@/context/useContextType';
import useAuth from '@/hooks/app/useAuth';
import { WavvyAPI } from '@/api/base/config';
import { getOnboardingRoute } from '@/utils/onboarding';
import { RouteURL } from '@/routes/paths';
import { NODE_ENV, NodeEnv } from '@/utils/enums.util';
import posthog from 'posthog-js';
import * as Sentry from '@sentry/react';

const isProd = import.meta.env.VITE_APP_ENVIRONMENT === 'prod';
const enforceAuth = NODE_ENV === NodeEnv.PRODUCTION || NODE_ENV === NodeEnv.STAGING;

/** Authenticated shell — Figma sidebar + cream canvas (no top NavBar). */
const DashboardLayout = () => {
    const { userContext } = useContextType();
    const user = userContext?.user;
    const navigate = useNavigate();
    useAuth({ enableSessionEffect: true });

    const [defaultOpen] = useState(() => {
        const stored = storage.fetch('sidebar-collapsed');
        return stored ? stored !== 'true' : true;
    });
    const [notificationsOpen, setNotificationsOpen] = useState(false);

    useEffect(() => {
        if (!enforceAuth) return;

        const hasSession = storage.checkToken() && storage.checkUserID();
        if (!hasSession) {
            void WavvyAPI.auth.logout();
            navigate(RouteURL.login, { replace: true });
            return;
        }

        let cancelled = false;
        (async () => {
            try {
                const statusResponse = await WavvyAPI.user.getOnboardingStatus();
                if (cancelled || statusResponse.error !== false) return;
                const data = statusResponse.data as
                    | {
                          step?: number;
                          status?: string;
                          userType?: string;
                      }
                    | undefined;
                if (!data) return;
                const status = data.status || 'not-started';
                if (status === 'completed') return;
                const route = getOnboardingRoute(data.step || 0, status, data.userType);
                if (route !== RouteURL.dashboard && route !== RouteURL.myAccount) {
                    navigate(route, { replace: true });
                }
            } catch {
                // Shell-first: ignore status failures
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [navigate]);

    useEffect(() => {
        if (!user || !isProd) return;

        const id = user._id || user.id || storage.getUserID();
        const email = user.email || storage.getUserEmail();

        if (!id || !email) return;

        posthog.identify(email, {
            id,
            email,
            name: user.firstName || user.lastName ? `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() : user.name,
            user_type: userContext?.userType || storage.getUserType(),
        });

        Sentry.setUser({
            id,
            email,
            username: user.name,
        });
    }, [user, userContext?.userType]);

    useEffect(() => {
        if (!user && isProd) {
            Sentry.setUser(null);
            posthog.reset();
        }
    }, [user]);

    return (
        <>
            <SidebarProvider defaultOpen={defaultOpen}>
                <div className="flex h-screen w-full min-h-0 bg-[var(--wavvy-page)] font-[Manrope]">
                    <AppSidebar />
                    <div className="relative flex min-h-0 min-w-0 flex-1 flex-col">
                        <div className="absolute right-8 top-6 z-30">
                            <button
                                type="button"
                                aria-label="Open notifications"
                                onClick={() => setNotificationsOpen((open) => !open)}
                                className="flex size-9 items-center justify-center rounded-full border border-[var(--wavvy-hairline)] bg-white text-ink transition-colors hover:bg-[var(--wavvy-page)]"
                            >
                                <Bell className="size-4" aria-hidden="true" />
                            </button>
                        </div>
                        <NotificationsPanel
                            isOpen={notificationsOpen}
                            onClose={() => setNotificationsOpen(false)}
                        />
                        <main
                            id="dashboard-body"
                            className={cn('dashboard-body flex min-h-0 flex-1 flex-col overflow-auto')}
                        >
                            <div className="dashboard-content w-full flex-1">
                                <div className="mt-0 px-8 py-8">
                                    <Outlet />
                                </div>
                            </div>
                        </main>
                    </div>
                </div>
            </SidebarProvider>
            <Toaster />
        </>
    );
};

export default DashboardLayout;

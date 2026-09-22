import type { IRouteItem } from '@/context/helpers/interface';
import { RouteURL } from './paths';

const sidebarRoutes: Array<IRouteItem> = [
    {
        name: 'dashboard',
        path: RouteURL.dashboard,
        title: 'Dashboard',
        subroutes: [],
        inroutes: [],
    },
    {
        name: 'recruitments',
        path: RouteURL.recruitments,
        title: 'Recruitments',
        subroutes: [],
        inroutes: [],
    },
    {
        name: 'settings',
        path: RouteURL.settings,
        title: 'Settings',
        subroutes: [
            { name: 'profile', path: RouteURL.profile, title: 'Profile' },
            { name: 'security', path: RouteURL.security, title: 'Security' },
            { name: 'billing', path: RouteURL.billing, title: 'Billing' },
        ],
        inroutes: [],
    },
];

export default sidebarRoutes;

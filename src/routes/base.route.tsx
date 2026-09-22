import type { IRoute } from '@/utils/interfaces.util';
import ErrorPage from '@/app/Error';
import { RouterErrorElement } from '@/components/base/common/error-boubdary';

/** Catch-all only — product `/` shell lives in recruitment.route.tsx. */
const baseRoutes: Array<IRoute> = [
    {
        name: 'error',
        path: '*',
        element: <ErrorPage />,
        errorElement: <RouterErrorElement />,
    },
];

export default baseRoutes;

/**
 * Central gate for recruiter SPA mock APIs.
 *
 * True only in Vite DEV, never in production/staging builds, and only when
 * VITE_IS_DEV is opted in. Call from AxiosService.call — not from forms.
 */

export type IsDevEnv = {
    DEV?: boolean;
    PROD?: boolean;
    MODE?: string;
    VITE_IS_DEV?: string;
    VITE_APP_ENVIRONMENT?: string;
    VITE_ENVIRONMENT?: string;
};

function truthyFlag(value: string | undefined): boolean {
    const v = (value ?? '').trim().toLowerCase();
    return v === 'true' || v === '1' || v === 'yes' || v === 'on';
}

function isProdLike(env: IsDevEnv): boolean {
    if (env.PROD === true) return true;
    const app = (env.VITE_APP_ENVIRONMENT ?? env.VITE_ENVIRONMENT ?? '')
        .trim()
        .toLowerCase();
    return app === 'prod' || app === 'production' || app === 'staging';
}

/**
 * Whether product API calls must be mocked (no live backend).
 * Pass `env` in tests; production code uses `import.meta.env`.
 */
export function isDev(env: IsDevEnv = import.meta.env): boolean {
    if (isProdLike(env)) return false;
    if (env.DEV !== true) return false;
    return truthyFlag(env.VITE_IS_DEV);
}

/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_APP_API_URL?: string;
    readonly VITE_APP_URL?: string;
    readonly VITE_ENVIRONMENT?: string;
    /** `prod` enables analytics (PostHog/Sentry) — same as flexprice-front */
    readonly VITE_APP_ENVIRONMENT?: string;
    readonly VITE_DEPLOYMENT_REGION?: string;
    /** Optional cookie domain for sharing theme across subdomains */
    readonly VITE_THEME_COOKIE_DOMAIN?: string;
    /**
     * Opt-in mock product APIs. Only honored in Vite DEV.
     * Production/staging builds never mock, even if this is set.
     */
    readonly VITE_IS_DEV?: string;
}

declare const __APP_VERSION__: string;

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

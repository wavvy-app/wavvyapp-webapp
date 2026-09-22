import { isDev } from '@/lib/is-dev';

/**
 * Visible only when mock APIs are on. Do not use emojis. Do not import in product forms.
 */
export function IsDevBanner() {
    if (!isDev()) return null;

    return (
        <div
            role="status"
            className="sticky top-0 z-[100] w-full border-b border-[var(--wavvy-hairline)] bg-[var(--wavvy-brand-tint)] px-4 py-2 text-center text-xs font-semibold text-[var(--wavvy-ink)]"
        >
            isDev is on. Product API calls are mocked. Set VITE_IS_DEV=false to use the live
            backend.
        </div>
    );
}

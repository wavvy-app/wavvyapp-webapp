import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Props = {
    companyName?: string;
    roleTitle?: string;
    stepLabel?: string;
    children: ReactNode;
};

/** Shared candidate chrome: company chip + footer — desktop + mobile responsive. */
export function CandidateChrome({
    companyName = 'Company',
    roleTitle,
    stepLabel,
    children,
}: Props) {
    return (
        <div className="mx-auto flex min-h-screen w-full max-w-[720px] flex-col px-4 py-6 sm:px-6 sm:py-10 lg:max-w-[880px]">
            <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-[8px] bg-[var(--wavvy-brand-deep)] text-sm font-extrabold text-white sm:size-9">
                        {companyName.charAt(0).toUpperCase()}
                    </span>
                    <div>
                        <p className="text-[15px] font-extrabold leading-none sm:text-lg">
                            {companyName}
                        </p>
                        {roleTitle ? (
                            <p className="mt-1 text-[10px] font-semibold text-muted-foreground sm:text-[14px]">
                                {roleTitle}
                            </p>
                        ) : null}
                    </div>
                </div>
                {stepLabel ? (
                    <span className="rounded-[99px] bg-[var(--wavvy-brand-tint)] px-3 py-1 text-[11px] font-bold text-[var(--wavvy-brand-deep)] sm:text-xs">
                        {stepLabel}
                    </span>
                ) : null}
            </header>

            <main className="flex-1">{children}</main>

            <footer className="mt-10 border-t border-[var(--wavvy-hairline)] pt-4 text-center">
                <p className="text-[11px] text-muted-foreground sm:text-[13px]">
                    Powered by Wavvy • Automated Recruiting Systems
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[11px] font-semibold text-muted-foreground sm:gap-4 sm:text-[13px]">
                    <Link to="#" className="hover:text-ink">
                        Support & FAQ
                    </Link>
                    <Link to="#" className="hover:text-ink">
                        Privacy Policy
                    </Link>
                    <Link to="#" className="hover:text-ink">
                        <span className="sm:hidden">Terms</span>
                        <span className="hidden sm:inline">Terms of Service</span>
                    </Link>
                </div>
            </footer>
        </div>
    );
}

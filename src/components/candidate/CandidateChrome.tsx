import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

function GoogleG({ size = 20 }: { size?: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 48 48"
            aria-hidden
            className="shrink-0"
        >
            <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
            />
            <path
                fill="#4285F4"
                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
            />
            <path
                fill="#FBBC05"
                d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
            />
            <path
                fill="#34A853"
                d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
            />
        </svg>
    );
}

function ProgressDots({
    count = 4,
    activeIndex = 1,
    className,
}: {
    count?: number;
    activeIndex?: number;
    className?: string;
}) {
    return (
        <div className={cn('flex items-center gap-2', className)} aria-hidden>
            {Array.from({ length: count }, (_, i) => (
                <span
                    key={i}
                    className={cn(
                        'rounded-full',
                        i + 1 === activeIndex
                            ? 'size-3 bg-[#8fae6f]'
                            : i + 1 < activeIndex
                              ? 'size-2 bg-[#8fae6f]'
                              : 'size-2 bg-[#e5e5df]',
                    )}
                />
            ))}
        </div>
    );
}

function InfoBanner({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <div
            className={cn(
                'flex items-start gap-3 rounded-xl bg-[#dce8d0] p-4 text-[13px] font-medium leading-[18.2px] text-[#4b6a4a]',
                className,
            )}
        >
            <svg
                className="mt-0.5 size-[18px] shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
            >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" strokeLinecap="round" />
            </svg>
            <div>{children}</div>
        </div>
    );
}

type Props = {
    companyName?: string;
    roleTitle?: string;
    stepLabel?: string;
    /** Short mobile step label (Figma mobile pills: "Step 1 of 4"). */
    stepShort?: string;
    /** Pill shown only on mobile right (status pages: PROCESSING, COMPLETE…). */
    mobilePill?: string;
    children: ReactNode;
};

/**
 * Shared candidate chrome — Figma `header-row` 68/48px + `public-footer` 82/74px.
 * Desktop pad-x 80, mobile 16. Page bg #fafaf9.
 * Status pages: desktop role on the right; mobile role under company + pill on the right.
 */
export function CandidateChrome({
    companyName = 'Company',
    roleTitle,
    stepLabel,
    stepShort,
    mobilePill,
    children,
}: Props) {
    const showPill = Boolean(stepLabel);
    const showRole = Boolean(roleTitle) && !showPill;
    const showMobileRole = showRole;

    return (
        <div className="flex min-h-screen w-full flex-col bg-[#fafaf9] font-[Manrope] text-[#1a1a1a]">
            <header className="h-12 shrink-0 border-b border-[#e5e5df] bg-white sm:h-[68px]">
                <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-5 lg:px-20">
                    <div className="flex items-center gap-3">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-white sm:size-7">
                            <GoogleG size={16} />
                        </span>
                        <span
                            className={
                                showMobileRole
                                    ? 'flex flex-col leading-tight'
                                    : 'flex items-center'
                            }
                        >
                            <span className="text-[15px] font-extrabold leading-[20.5px] text-[#424242] sm:text-lg sm:leading-[24.6px]">
                                {companyName}
                            </span>
                            {showMobileRole && (
                                <span className="text-[11px] font-normal leading-[15px] text-[#71717a] sm:hidden">
                                    {roleTitle}
                                </span>
                            )}
                        </span>
                    </div>
                    {showPill ? (
                        <span className="inline-flex h-[23px] items-center rounded-[99px] bg-[#dce8d0] px-2.5 text-[11px] font-bold leading-[15px] text-[#4b6a4a] sm:h-7 sm:px-3 sm:text-xs sm:leading-[16.4px]">
                            <span className="sm:hidden">{stepShort || stepLabel}</span>
                            <span className="hidden sm:inline">{stepLabel}</span>
                        </span>
                    ) : showRole ? (
                        <>
                            <span className="text-[13px] font-semibold leading-[18px] text-[#71717a] sm:hidden">
                                {mobilePill ? (
                                    <span className="inline-flex h-[23px] items-center rounded-[99px] bg-[#dce8d0] px-2.5 text-[11px] font-bold uppercase leading-[15px] tracking-wide text-[#4b6a4a]">
                                        {mobilePill}
                                    </span>
                                ) : (
                                    roleTitle
                                )}
                            </span>
                            <span className="hidden text-sm font-semibold leading-[19.1px] text-[#71717a] sm:inline">
                                {roleTitle}
                            </span>
                        </>
                    ) : null}
                </div>
            </header>

            <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-5 sm:px-5 sm:py-8 lg:px-20 lg:py-12">
                {children}
            </main>

            <footer className="mt-auto shrink-0 border-t border-[#e5e5df] bg-white lg:bg-transparent">
                <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-3 px-4 py-4 lg:h-[82px] lg:flex-row lg:justify-between lg:gap-0 lg:px-20 lg:py-0">
                    <p className="text-center text-[11px] font-normal leading-[15px] text-[#71717a] lg:text-[13px] lg:leading-[17.76px]">
                        Powered by Wavvy • Automated Recruiting Systems
                    </p>
                    <div className="flex items-center gap-4 text-[11px] font-semibold leading-[15px] text-[#71717a] lg:gap-6 lg:text-[13px] lg:leading-[17.76px]">
                        <Link to="#" className="hover:text-[#1a1a1a]">
                            Support &amp; FAQ
                        </Link>
                        <Link to="#" className="hover:text-[#1a1a1a]">
                            Privacy Policy
                        </Link>
                        <Link to="#" className="hover:text-[#1a1a1a]">
                            <span className="lg:hidden">Terms</span>
                            <span className="hidden lg:inline">Terms of Service</span>
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export { ProgressDots, InfoBanner, GoogleG };

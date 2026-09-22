import { cn } from '@/lib/cn';

type BrandMarkProps = {
    variant?: 'light' | 'dark';
    showBadge?: boolean;
    className?: string;
};

/** Figma logo lockup: sage 24×24 mark + Manrope ExtraBold wordmark (+ optional WISE AI badge). */
export function WavvyBrandMark({ variant = 'light', showBadge = true, className }: BrandMarkProps) {
    const wordColor = variant === 'dark' ? 'text-white' : 'text-[var(--wavvy-ink)]';
    const badgeBg = variant === 'dark' ? 'bg-[var(--wavvy-brand-tint)]' : 'bg-[var(--wavvy-inverse)]';
    const badgeText = variant === 'dark' ? 'text-[var(--wavvy-brand-deep)]' : 'text-white';

    return (
        <div className={cn('inline-flex items-center gap-2', className)} aria-label="Wavvy">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-[6px] bg-primary">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                        d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"
                        stroke="#1a1a1a"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"
                        stroke="#1a1a1a"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"
                        stroke="#1a1a1a"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </span>
            <span className={cn('text-xl font-extrabold leading-[27px]', wordColor)}>Wavvy</span>
            {showBadge && (
                <span
                    className={cn(
                        'inline-flex h-[18px] items-center rounded px-1.5 text-[10px] font-extrabold leading-[14px]',
                        badgeBg,
                        badgeText,
                    )}
                >
                    WISE AI
                </span>
            )}
        </div>
    );
}

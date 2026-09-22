import { cn } from '@/lib/cn';

/** Map API status to Figma-facing labels. API only has draft | published. */
export function statusLabel(status?: string) {
    if (status === 'published') return 'Active';
    if (status === 'draft') return 'Draft';
    return status || 'Draft';
}

export function StatusBadge({ status, className }: { status?: string; className?: string }) {
    const label = statusLabel(status);
    const tone =
        label === 'Active'
            ? 'bg-[var(--wavvy-brand-tint)] text-[var(--wavvy-brand-deep)]'
            : label === 'Draft'
              ? 'bg-[#f0f0ec] text-[#4a4d54]'
              : label === 'Paused'
                ? 'bg-[#fef3c7] text-[#92400e]'
                : label === 'Closed'
                  ? 'bg-[#fee2e2] text-[#991b1b]'
                  : 'bg-[#f0f0ec] text-muted-foreground';

    return (
        <span
            className={cn(
                'inline-flex h-6 items-center rounded-[99px] px-2.5 text-xs font-bold',
                tone,
                className,
            )}
        >
            {label}
        </span>
    );
}

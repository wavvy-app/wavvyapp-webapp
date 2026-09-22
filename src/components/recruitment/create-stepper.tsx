import { cn } from '@/lib/cn';

/** Figma create frames show 5 visual stages; product locks 4 steps (§13.1). */
export const CREATE_FIGMA_STAGES = [
    { key: 1, label: 'Job Information', productStep: 1 },
    { key: 2, label: 'Evaluation Criteria', productStep: 2 },
    { key: 3, label: 'Interview Config', productStep: 3 },
    { key: 4, label: 'AI Interview', productStep: 3 },
    { key: 5, label: 'Review & Publish', productStep: 4 },
] as const;

type Props = {
    /** 1–5 Figma frame index */
    activeFrame: 1 | 2 | 3 | 4 | 5;
};

/** Matches `stepper-container` on hifi-step-* (white 60px bar, 28px circles). */
export function CreateStepper({ activeFrame }: Props) {
    return (
        <div className="-mx-8 mb-8 border-b border-[var(--wavvy-hairline)] bg-white px-8">
            <ol className="flex h-[60px] flex-wrap items-center gap-x-1 overflow-x-auto">
                {CREATE_FIGMA_STAGES.map((stage, idx) => {
                    const done = stage.key < activeFrame;
                    const current = stage.key === activeFrame;
                    const upcoming = !done && !current;
                    return (
                        <li key={stage.key} className="flex items-center gap-2">
                            <span
                                className={cn(
                                    'flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                                    (done || current) &&
                                        'bg-[var(--wavvy-brand-deep)] text-white',
                                    upcoming &&
                                        'bg-[var(--wavvy-page)] text-muted-foreground ring-1 ring-[var(--wavvy-hairline)]',
                                )}
                            >
                                {stage.key}
                            </span>
                            <span
                                className={cn(
                                    'whitespace-nowrap text-sm',
                                    current && 'font-bold text-ink',
                                    done && 'font-medium text-muted-foreground',
                                    upcoming && 'font-medium text-muted-foreground',
                                )}
                            >
                                {stage.label}
                            </span>
                            {idx < CREATE_FIGMA_STAGES.length - 1 && (
                                <span
                                    className={cn(
                                        'mx-2 hidden h-px w-10 shrink-0 sm:block',
                                        done || current
                                            ? 'bg-[var(--wavvy-brand-deep)]'
                                            : 'bg-[var(--wavvy-hairline)]',
                                    )}
                                />
                            )}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}

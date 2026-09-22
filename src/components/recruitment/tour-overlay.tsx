import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { RouteURL } from '@/routes/paths';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const STEPS = [
    { n: '01', title: 'Creating Interviews' },
    { n: '02', title: 'Managing Candidates' },
    { n: '03', title: 'Reading Analytics' },
    { n: '04', title: 'Team Collaboration' },
] as const;

const STORAGE_KEY = 'wavvy-tour-dismissed';

/** Dashboard Quick Tour video (P087 / Figma `hifi-tour-video` 18:5858). */
const TOUR_VIDEO_URL = 'https://youtu.be/tJbzMqJGH4k';
const TOUR_VIDEO_EMBED_SRC = `https://www.youtube.com/embed/${TOUR_VIDEO_URL.split('/').pop()}`;

/** Figma `hifi-tour-video` 18:5858 — dashboard tour overlay (not review-video). */
export function TourOverlay() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        try {
            if (sessionStorage.getItem(STORAGE_KEY) === '1') return;
            if (localStorage.getItem(STORAGE_KEY) === '1') return;
            setOpen(true);
        } catch {
            setOpen(false);
        }
    }, []);

    const dismiss = (persist: boolean) => {
        setOpen(false);
        try {
            sessionStorage.setItem(STORAGE_KEY, '1');
            if (persist) localStorage.setItem(STORAGE_KEY, '1');
        } catch {
            /* ignore */
        }
    };

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tour-title"
        >
            <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--wavvy-hairline)] bg-white shadow-xl">
                <div className="aspect-video bg-[var(--wavvy-inverse)]">
                    <iframe
                        title="Quick Tour: Learn the Essentials"
                        src={TOUR_VIDEO_EMBED_SRC}
                        className="size-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                    />
                </div>
                <div className="p-6">
                    <h2 id="tour-title" className="text-lg font-extrabold text-ink">
                        Quick Tour: Learn the Essentials
                    </h2>
                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        {STEPS.map((s, i) => (
                            <div
                                key={s.n}
                                className={cn(
                                    'rounded-xl border border-[var(--wavvy-hairline)] px-3 py-2.5',
                                    i === 0 && 'border-[var(--wavvy-brand-deep)] bg-[var(--wavvy-brand-tint)]',
                                )}
                            >
                                <p className="text-[10px] font-extrabold uppercase text-muted-foreground">
                                    Step {s.n}
                                </p>
                                <p className="text-xs font-bold text-ink">{s.title}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 flex flex-wrap justify-end gap-2">
                        <Button
                            variant="outline"
                            className="rounded-[99px] font-bold"
                            onClick={() => dismiss(true)}
                        >
                            Skip Tour
                        </Button>
                        <Button
                            className="rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                            asChild
                        >
                            <Link to={RouteURL.recruitmentNew} onClick={() => dismiss(true)}>
                                Get Started →
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

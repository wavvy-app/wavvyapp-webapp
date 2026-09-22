import { useNavigate } from 'react-router-dom';
import { ArrowRight, Play, Sparkles, Users, Video } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { RouteURL } from '@/routes/paths';
import { cn } from '@/lib/cn';

/** Figma sidebar chrome behind onboarding modals (measure 18:1579; no nested DashboardLayout). */
function ShellBackdrop() {
    return (
        <div className="flex min-h-screen bg-[var(--wavvy-page)] font-[Manrope]" aria-hidden>
            <aside className="hidden w-[240px] shrink-0 border-r border-[var(--wavvy-hairline)] bg-white px-5 pt-5 pb-5 md:flex md:flex-col">
                <div className="flex items-center gap-2">
                    <span className="size-6 rounded-[6px] bg-primary" />
                    <span className="text-xl font-extrabold text-[var(--wavvy-ink)]">Wavvy</span>
                </div>
                <div className="mt-4 flex h-[34px] items-center gap-2 rounded-[10px] border border-[var(--wavvy-hairline)] bg-[var(--wavvy-page)] px-3">
                    <span className="size-[18px] rounded bg-[var(--wavvy-brand-deep)]" />
                    <span className="text-[13px] font-bold text-[var(--wavvy-ink)]">Workspace</span>
                </div>
                <div className="mt-4 flex h-[38px] items-center justify-center rounded-[99px] bg-primary text-[13px] font-bold text-[var(--wavvy-ink)]">
                    Create Recruitment
                </div>
                <nav className="mt-4 flex flex-col gap-1">
                    <div className="flex h-[39px] items-center rounded-[99px] bg-[var(--wavvy-brand-tint)] px-4 text-sm font-bold text-[var(--wavvy-ink)]">
                        Dashboard
                    </div>
                    <div className="flex h-[39px] items-center px-4 text-sm font-medium text-[var(--wavvy-nav-inactive)]">
                        Recruitments
                    </div>
                    <div className="flex h-[39px] items-center px-4 text-sm font-medium text-[var(--wavvy-nav-inactive)]">
                        Settings
                    </div>
                </nav>
                <div className="mt-auto space-y-3 pt-8">
                    <div className="rounded-xl bg-[var(--wavvy-inverse)] p-3.5">
                        <p className="text-xs font-bold text-white">Try AI Interviews!</p>
                        <p className="mt-1 text-[11px] leading-[1.4] text-[var(--wavvy-muted-soft)]">
                            Screen asynchronously with fully automated agents.
                        </p>
                        <p className="mt-2 text-[11px] font-bold text-primary">Get Started</p>
                    </div>
                    <div className="flex items-center gap-2.5 border-t border-[var(--wavvy-hairline)] pt-3">
                        <div className="size-8 rounded-full bg-[var(--wavvy-brand-tint)]" />
                        <div>
                            <p className="text-[13px] font-bold text-[var(--wavvy-ink)]">Sarah Jenkins</p>
                            <p className="text-[11px] text-muted-foreground">Lead Recruiter</p>
                        </div>
                    </div>
                </div>
            </aside>
            <div className="flex-1 p-8">
                <div className="h-9 w-40 rounded bg-[var(--wavvy-hairline)]/60" />
                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {[1, 2, 3].map((n) => (
                        <div
                            key={n}
                            className="h-[109px] rounded-2xl border border-[var(--wavvy-hairline)] bg-white"
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

export function OnboardingWelcome() {
    const navigate = useNavigate();

    return (
        <div className="relative min-h-screen">
            <div className="pointer-events-none select-none">
                <ShellBackdrop />
            </div>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--wavvy-inverse)]/33 px-4">
                {/* Figma 18:5234 modal-card 560×455 r16, 40px padding */}
                <div className="w-full max-w-[560px] rounded-[16px] border border-[var(--wavvy-hairline)] bg-white p-10 shadow-none">
                    <div className="flex h-40 items-center justify-center rounded-xl bg-[var(--wavvy-brand-tint)]">
                        <div className="flex size-16 items-center justify-center rounded-2xl bg-primary">
                            <Sparkles className="size-8 text-[var(--wavvy-ink)]" />
                        </div>
                    </div>
                    <h1 className="mt-6 text-center text-[28px] font-extrabold leading-[38px] text-[var(--wavvy-ink)]">
                        Welcome to Wavvy!
                    </h1>
                    <p className="mt-2 text-center text-[15px] leading-[22.5px] text-muted-foreground">
                        Let&apos;s get your recruiter space set up in just a few minutes so you can
                        start creating intelligent interviews.
                    </p>
                    <Button
                        type="button"
                        className="mt-6 h-[43px] w-full rounded-[99px] bg-primary text-sm font-bold text-black"
                        onClick={() => navigate(RouteURL.onboardingComplete)}
                    >
                        Get Started →
                    </Button>
                    <p className="mt-3 text-center text-xs font-semibold text-[var(--wavvy-brand-deep)]">
                        Step 1 of 5: Getting Started
                    </p>
                </div>
            </div>
        </div>
    );
}

const NEXT_ACTIONS = [
    {
        title: 'Create Your First Interview',
        description: 'Deploy AI agents to screen candidates asynchronously',
        icon: Play,
        tint: true,
        to: RouteURL.recruitmentNew,
    },
    {
        title: 'Add Your First Client',
        description: 'Set up isolated interview environments for clients',
        icon: Users,
        tint: false,
        // EVALUATE client-switcher — skip as gate; go dashboard
        to: RouteURL.dashboard,
    },
    {
        title: 'Watch a Quick Tour',
        description: 'Spend 2 minutes learning how Wavvy WISE works',
        icon: Video,
        tint: false,
        to: RouteURL.dashboard,
    },
];

export function OnboardingComplete() {
    const navigate = useNavigate();

    return (
        <div className="relative min-h-screen">
            <div className="pointer-events-none select-none">
                <ShellBackdrop />
            </div>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--wavvy-inverse)]/33 px-4">
                {/* Figma 18:5656 modal-card 600×534 r16 */}
                <div className="w-full max-w-[600px] rounded-[16px] border border-[var(--wavvy-hairline)] bg-white p-10">
                    <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[var(--wavvy-brand-tint)]">
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            className="text-[var(--wavvy-brand-deep)]"
                            aria-hidden
                        >
                            <path
                                d="M5 12l5 5L20 7"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                    <h1 className="mt-6 text-center text-2xl font-extrabold leading-8 text-[var(--wavvy-ink)]">
                        You&apos;re all set!
                    </h1>
                    <p className="mt-1 text-center text-sm text-muted-foreground">
                        Your recruitment workspace is configured and ready for production.
                    </p>

                    <div className="mt-8 flex flex-col gap-2">
                        {NEXT_ACTIONS.map((action) => {
                            const Icon = action.icon;
                            return (
                                <button
                                    key={action.title}
                                    type="button"
                                    onClick={() => navigate(action.to)}
                                    className={cn(
                                        'flex w-full items-center gap-3 rounded-xl border border-[var(--wavvy-hairline)] px-[18px] py-[18px] text-left',
                                        action.tint ? 'bg-[var(--wavvy-brand-tint)]' : 'bg-white',
                                    )}
                                >
                                    <span
                                        className={cn(
                                            'flex size-8 items-center justify-center rounded-lg',
                                            action.tint ? 'bg-primary' : 'bg-[var(--wavvy-page)]',
                                        )}
                                    >
                                        <Icon className="size-4 text-[var(--wavvy-ink)]" />
                                    </span>
                                    <span className="flex-1">
                                        <span className="block text-sm font-bold text-[var(--wavvy-ink)]">
                                            {action.title}
                                        </span>
                                        <span className="block text-xs text-muted-foreground">
                                            {action.description}
                                        </span>
                                    </span>
                                    <ArrowRight className="size-4 text-muted-foreground" />
                                </button>
                            );
                        })}
                    </div>

                    <Button
                        type="button"
                        className="mt-6 h-[43px] w-full rounded-[99px] bg-primary text-sm font-bold text-black"
                        onClick={() => navigate(RouteURL.dashboard)}
                    >
                        Go to Dashboard
                    </Button>
                </div>
            </div>
        </div>
    );
}

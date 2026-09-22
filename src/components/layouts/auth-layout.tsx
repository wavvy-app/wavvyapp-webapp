import type { ReactNode } from 'react';
import { Toaster } from '@/components/ui/Sonner';
import { WavvyBrandMark } from '@/components/base/common/WavvyBrandMark';
import { cn } from '@/lib/cn';

export type AuthPanelContent = {
    headline: string;
    body: string;
    bullets: string[];
    quote: string;
    quoteName: string;
    quoteRole: string;
    footer: string;
};

interface IAuthLayout {
    children: ReactNode;
    panel: AuthPanelContent;
    /** Optional chrome above the form (logo row, progress, etc.) */
    formHeader?: ReactNode;
    /** Optional footer under the form column content */
    formFooter?: ReactNode;
    className?: string;
}

/**
 * Figma auth split: 560 inverse left + 880 white right (hifi-desktop-login / signup / forgot).
 * Measured from channel vq52dhuq (18:4675 / 18:4747 / 18:5065).
 */
export const AuthLayout = (props: IAuthLayout) => {
    const { children, panel, formHeader, formFooter, className } = props;

    return (
        <>
            <div className={cn('flex min-h-screen w-full bg-[var(--wavvy-page)]', className)}>
                <aside className="relative hidden w-[560px] shrink-0 flex-col bg-[var(--wavvy-inverse)] px-14 py-14 lg:flex">
                    <div className="flex flex-1 flex-col">
                        <WavvyBrandMark variant="dark" />

                        <div className="mt-[48px] max-w-[448px]">
                            <h1 className="text-[32px] font-extrabold leading-[38.4px] text-white">
                                {panel.headline}
                            </h1>
                            <p className="mt-4 text-[15px] font-normal leading-[22.5px] text-[var(--wavvy-muted-soft)]">
                                {panel.body}
                            </p>
                        </div>

                        <ul className="mt-12 flex max-w-[448px] flex-col gap-[14px]">
                            {panel.bullets.map((item) => (
                                <li key={item} className="flex items-center gap-3">
                                    <span className="size-2 shrink-0 rounded-full bg-primary" />
                                    <span className="text-sm font-semibold leading-[19px] text-white">
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-auto max-w-[448px] pt-16">
                            <div className="rounded-xl border border-[#33352c] bg-[#262822] p-5">
                                <p className="text-[13px] font-normal leading-[19.5px] text-[var(--wavvy-page)]">
                                    {panel.quote}
                                </p>
                                <div className="mt-4 flex items-center gap-2">
                                    <span className="size-6 shrink-0 rounded-xl bg-[var(--wavvy-brand-tint)]" />
                                    <div>
                                        <p className="text-xs font-bold leading-4 text-white">
                                            {panel.quoteName}
                                        </p>
                                        <p className="text-[11px] font-normal leading-[15px] text-[var(--wavvy-muted-soft)]">
                                            {panel.quoteRole}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <p className="mt-8 text-xs font-normal leading-4 text-[var(--wavvy-muted-soft)]">
                                {panel.footer}
                            </p>
                        </div>
                    </div>
                </aside>

                <main className="flex min-h-screen flex-1 flex-col bg-white px-6 py-10 sm:px-16 lg:px-[120px] lg:py-20">
                    <div className="mx-auto flex w-full max-w-[640px] flex-1 flex-col">
                        {formHeader}
                        <div className="flex-1">{children}</div>
                        {formFooter}
                    </div>
                </main>
            </div>
            <Toaster />
        </>
    );
};

export const AUTH_PANELS = {
    login: {
        headline: 'AI hiring, streamlined.',
        body: "Scale your recruiting team's capability without increasing headcount. Wavvy automates the repetitive parts of screening while keeping human recruiters firmly in control.",
        bullets: [
            'Automated screening & AI-powered scoring',
            'Prioritized candidate action queue',
            'Pipeline visibility across active roles',
        ],
        quote: '"Wavvy has completely transformed our engineering pipeline. The AI-analyzed screening allows us to jump straight to high-signal technical evaluations."',
        quoteName: 'Sarah Jenkins',
        quoteRole: 'Lead Recruiter, Google',
        footer: 'Secure • AI-powered • Built for modern recruiters',
    },
    signup: {
        headline: 'Built for modern recruiting teams.',
        body: 'Enable collaborative hiring workflows, establish unified evaluation metrics, and utilize AI screening structures to ensure objective and scalable screening assessments.',
        bullets: [
            'Structured candidate evaluation profiles',
            'AI scoring paired with manual recruiter overrides',
            'Collaborative shared review queues',
        ],
        quote: '"The structured evaluation cards completely eliminated bias in our initial screenings. The collaborative queue means the whole hiring team is aligned from day one."',
        quoteName: 'Marcus Vane',
        quoteRole: 'VP of Talent, Meridian Global',
        footer: 'Secure • AI-powered • Built for modern recruiters',
    },
    signupRole: {
        headline: 'Choose your workflow.',
        body: 'Every role in Wavvy is tuned for the exact requirements of different recruiting archetypes. Assign direct workflows that align with how your team manages talent acquisition.',
        bullets: [
            'Granular role-based access controls',
            'Customizable interview and grading approvals',
            'Global team-level pipeline reporting',
        ],
        quote: '"Wavvy fits our staffing structure perfectly. We can partition client-facing work for our external agents while retaining full analytics control."',
        quoteName: 'Clara Osterman',
        quoteRole: 'Director, Apex Talent Group',
        footer: 'Secure • AI-powered • Built for modern recruiters',
    },
    forgot: {
        headline: 'Hiring intelligence, built for recruiters.',
        body: 'AI-powered pre-screening that helps you find the right candidate, faster. Scale capability without adding head count.',
        bullets: [
            'Automated screening & AI scoring',
            'Asynchronous video-first evaluation',
        ],
        quote: '"Wavvy WISE transformed our top-of-funnel filter rate. The AI transcribes and summarizes perfectly so we can skip straight to shortlisting."',
        quoteName: 'Sarah Jenkins',
        quoteRole: 'Lead Recruiter, Google',
        footer: 'Secure • SOC2 Compliant • ISO Certified',
    },
} as const satisfies Record<string, AuthPanelContent>;

import { useNavigate, useParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { WavvyAPI } from '@/api/base/config';
import { CandidateChrome } from '@/components/candidate/CandidateChrome';
import { Button } from '@/components/ui/Button';
import {
    companyFromRedeem,
    roleFromRedeem,
    useInviteRedeem,
} from '@/hooks/app/useInviteRedeem';
import { RouteURL } from '@/routes/paths';

const BEATS = [
    {
        n: '1',
        title: 'Quick registration',
        body: 'Tell us about yourself and drop your resume in under 2 minutes.',
        mobile: 'Tell us about yourself and drop your resume.',
    },
    {
        n: '2',
        title: 'Camera & mic check',
        body: "Make sure you're well-lit and your voice can be clearly captured.",
        mobile: 'Ensure your voice and lighting are optimal.',
    },
    {
        n: '3',
        title: 'Practice question',
        mobileTitle: 'Practice questions',
        body: 'Try an ungraded exercise to get comfortable before recording.',
        mobile: 'Ungraded mock run to build absolute confidence.',
    },
    {
        n: '4',
        title: 'Answer the interview',
        mobileTitle: 'Hiring panel review',
        body: 'Record video answers to structured questions from the hiring team.',
        mobile: 'Securely reviewable by managers afterwards.',
    },
] as const;

/**
 * Figma `hifi-interview-welcome` 18:66 + `mobile-interview-welcome` 18:989.
 * Registration (P094) and Practice (P096) stay EVALUATE — Continue routes to setup.
 */
export default function InterviewWelcome() {
    const { token = '' } = useParams();
    const navigate = useNavigate();
    const { data } = useInviteRedeem(token);
    const company = companyFromRedeem(data);
    const role = roleFromRedeem(data);

    const accept = useMutation({
        mutationFn: async () => {
            if (data?.invitation.disclosuresAccepted) return;
            const res = await WavvyAPI.invitation.acceptDisclosures(token, {
                whyInterview: true,
                responsesHandling: true,
                aiDoesNotDecide: true,
            });
            if (res.error) throw new Error(res.message || 'Could not accept disclosures');
        },
        onSuccess: () => navigate(RouteURL.interviewSetup(token)),
        onError: (e: Error) => toast.error(e.message),
    });

    return (
        <CandidateChrome companyName={company} stepLabel="Step 1 of 4: Welcome & Overview">
            <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5 sm:p-8">
                <h1 className="text-[16px] font-extrabold text-ink sm:text-[24px]">
                    <span className="sm:hidden">Asynchronous Interview</span>
                    <span className="hidden sm:inline">How this Asynchronous Interview Works</span>
                </h1>

                <ol className="mt-5 space-y-3">
                    {BEATS.map((b) => (
                        <li key={b.n} className="flex gap-3">
                            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[var(--wavvy-brand-tint)] text-[12px] font-bold text-[var(--wavvy-brand-deep)] sm:text-[13px]">
                                {b.n}
                            </span>
                            <div>
                                <p className="text-[13px] font-bold text-ink sm:text-sm">
                                    <span className="sm:hidden">
                                        {'mobileTitle' in b && b.mobileTitle
                                            ? b.mobileTitle
                                            : b.title}
                                    </span>
                                    <span className="hidden sm:inline">{b.title}</span>
                                </p>
                                <p className="text-[11px] text-muted-foreground sm:hidden">
                                    {b.mobile}
                                </p>
                                <p className="hidden text-xs text-muted-foreground sm:block">
                                    {b.body}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>

                <div className="mt-6 hidden space-y-4 sm:block">
                    <div>
                        <h2 className="text-[15px] font-bold text-ink">What to Expect</h2>
                        <ul className="mt-2 space-y-1 text-[13px] text-muted-foreground">
                            <li>• Structured questions for {role}.</li>
                            <li>• Think-time and answer windows per question.</li>
                            <li>• Progress is saved. Take breaks if needed before finalizing.</li>
                        </ul>
                    </div>
                    <div>
                        <h2 className="text-[15px] font-bold text-ink">Before You Start</h2>
                        <ul className="mt-2 space-y-1 text-[13px] text-muted-foreground">
                            <li>• Find a quiet, well-lit space with no background distractions.</li>
                            <li>• Use a modern browser with camera/mic permissions enabled.</li>
                            <li>• A stable internet connection is required for saving videos.</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-6 rounded-xl bg-[var(--wavvy-page)] p-4">
                    <p className="text-[13px] font-bold text-ink sm:text-sm">Tips for Success:</p>
                    <p className="mt-1 text-[11px] text-muted-foreground sm:text-[13px]">
                        Treat this exactly like an in-person tech panel. Speak clearly, look directly
                        into your camera, and structure your responses.
                    </p>
                </div>

                <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
                    <Button
                        variant="outline"
                        className="h-11 rounded-[99px] font-semibold"
                        onClick={() => navigate(RouteURL.interviewInvite(token))}
                    >
                        Go Back
                    </Button>
                    <Button
                        className="h-11 rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                        loading={accept.isPending}
                        onClick={() => accept.mutate()}
                    >
                        <span className="sm:hidden">Continue</span>
                        <span className="hidden sm:inline">Continue to Registration →</span>
                    </Button>
                </div>
            </div>
        </CandidateChrome>
    );
}

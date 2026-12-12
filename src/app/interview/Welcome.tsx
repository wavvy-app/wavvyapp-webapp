import { useNavigate, useParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ArrowLeft, Check, TriangleAlert } from 'lucide-react';
import { WavvyAPI } from '@/api/base/config';
import {
    CandidateChrome,
    InfoBanner,
    ProgressDots,
} from '@/components/candidate/CandidateChrome';
import { Button } from '@/components/ui/Button';
import {
    companyFromRedeem,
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
 * Step 1 of 4 → Continue routes to Registration (18:159).
 */
export default function InterviewWelcome() {
    const { token = '' } = useParams();
    const navigate = useNavigate();
    const { data } = useInviteRedeem(token);
    const company = companyFromRedeem(data);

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
        onSuccess: () => navigate(RouteURL.interviewRegistration(token)),
        onError: (e: Error) => toast.error(e.message),
    });

    return (
        <CandidateChrome
            companyName={company}
            stepLabel="Step 1 of 4: Welcome & Overview"
            stepShort="Step 1 of 4"
        >
            <div className="mx-auto w-full max-w-[920px] rounded-3xl border border-[#e5e5df] bg-white p-5 sm:p-10">
                <div className="flex items-start justify-between gap-4">
                    <h1 className="text-[18px] font-extrabold leading-tight text-[#1a1a1a] sm:text-2xl sm:leading-[32.8px]">
                        <span className="sm:hidden">Asynchronous Interview</span>
                        <span className="hidden sm:inline">
                            How this Asynchronous Interview Works
                        </span>
                    </h1>
                    <ProgressDots activeIndex={1} className="mt-2 shrink-0" />
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {BEATS.map((b) => (
                        <div
                            key={b.n}
                            className="rounded-2xl border border-[#e5e5df] bg-[#fafaf9] p-4 lg:p-5"
                        >
                            <span className="flex size-7 items-center justify-center rounded-full bg-[#8fae6f] text-[13px] font-bold text-[#1a1a1a]">
                                {b.n}
                            </span>
                            <p className="mt-3 text-[14px] font-bold leading-[19.1px] text-[#1a1a1a]">
                                <span className="sm:hidden">
                                    {'mobileTitle' in b && b.mobileTitle
                                        ? b.mobileTitle
                                        : b.title}
                                </span>
                                <span className="hidden sm:inline">{b.title}</span>
                            </p>
                            <p className="mt-1 text-[11px] font-normal leading-snug text-[#71717a] sm:text-[13px] sm:leading-[18.2px]">
                                <span className="sm:hidden">{b.mobile}</span>
                                <span className="hidden sm:inline">{b.body}</span>
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-6 hidden grid-cols-2 gap-5 sm:grid">
                    <div className="rounded-2xl border border-[#e5e5df] bg-[#fafaf9] p-6">
                        <div className="flex items-center gap-2">
                            <Check className="size-4 text-[#4b6a4a]" aria-hidden />
                            <h2 className="text-[15px] font-bold leading-[20.5px] text-[#1a1a1a]">
                                What to Expect
                            </h2>
                        </div>
                        <ul className="mt-4 space-y-3 text-[13px] font-normal leading-[18.2px] text-[#71717a]">
                            <li>• 5 core questions targeting infrastructure &amp; systems engineering.</li>
                            <li>• You&apos;ll have up to 2 minutes of think-time and 3 minutes to answer each.</li>
                            <li>• Progress is saved. Take breaks if needed before finalizing.</li>
                        </ul>
                    </div>
                    <div className="rounded-2xl border border-[#e5e5df] bg-[#fafaf9] p-6">
                        <div className="flex items-center gap-2">
                            <TriangleAlert className="size-4 text-[#b45309]" aria-hidden />
                            <h2 className="text-[15px] font-bold leading-[20.5px] text-[#1a1a1a]">
                                Before You Start
                            </h2>
                        </div>
                        <ul className="mt-4 space-y-3 text-[13px] font-normal leading-[18.2px] text-[#71717a]">
                            <li>• Find a quiet, well-lit space with no background distractions.</li>
                            <li>• Use a modern browser (Chrome, Safari, Firefox) with permissions enabled.</li>
                            <li>• A stable internet connection is required for saving videos.</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-6 rounded-2xl border border-[#e5e5df] bg-[#fafaf9] p-4 sm:border-0 sm:bg-transparent sm:p-0">
                    <p className="text-[14px] font-bold leading-[19.1px] text-[#1a1a1a]">
                        Tips for Success:
                    </p>
                    <p className="mt-2 text-[13px] font-normal leading-[18.2px] text-[#71717a] sm:text-sm sm:leading-[19.1px]">
                        <span className="sm:hidden">
                            Treat this like an in-person panel. Look directly at your camera,
                            speak clearly, and structure your thinking systematically.
                        </span>
                        <span className="hidden sm:inline">
                            Treat this exactly like an in-person tech panel. Speak clearly, look
                            directly into your camera, and structure your responses systematically.
                            Use the whiteboard or coding paper if needed—we prioritize clear
                            structural thinking over memorization.
                        </span>
                    </p>
                </div>

                <InfoBanner className="mt-6 hidden sm:flex">
                    All submitted recordings are reviewed by our engineering managers and human
                    talent team. No automated AI rejection models are used.
                </InfoBanner>

                <div className="mt-6 flex items-center justify-between gap-3">
                    <button
                        type="button"
                        className="inline-flex items-center gap-2 text-[14px] font-semibold leading-[19.1px] text-[#71717a] hover:text-[#1a1a1a]"
                        onClick={() => navigate(RouteURL.interviewInvite(token))}
                    >
                        <ArrowLeft className="size-3.5" aria-hidden />
                        Go Back
                    </button>
                    <Button
                        className="h-[43px] rounded-[99px] px-6 text-sm font-bold text-[#1a1a1a] sm:h-[47px] sm:px-6"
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

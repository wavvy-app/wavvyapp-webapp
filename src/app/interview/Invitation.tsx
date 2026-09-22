import { useNavigate, useParams } from 'react-router-dom';
import { CandidateChrome } from '@/components/candidate/CandidateChrome';
import { Button } from '@/components/ui/Button';
import {
    companyFromRedeem,
    roleFromRedeem,
    useInviteRedeem,
} from '@/hooks/app/useInviteRedeem';
import { RouteURL } from '@/routes/paths';

const STEPS = [
    {
        n: '1',
        title: 'Register Profile',
        body: 'Provide basic information, confirm experience, and attach your resume.',
        mobileBody: 'Provide basic information and attach your resume.',
    },
    {
        n: '2',
        title: 'Setup Check',
        body: 'Ensure your camera and microphone are configured and working properly.',
        mobileBody: 'Ensure your camera and microphone are working.',
    },
    {
        n: '3',
        title: 'Complete Recorded Questions',
        mobileTitle: 'Recorded Questions',
        body: 'Answer technical and situational questions on video at your own pace.',
        mobileBody: 'Answer technical and situational prompts on video.',
    },
] as const;

/** Figma `hifi-interview-invitation` 18:3 + `mobile-interview-invitation` 18:923. */
export default function InterviewInvitation() {
    const { token = '' } = useParams();
    const navigate = useNavigate();
    const { data, isLoading, error } = useInviteRedeem(token);
    const company = companyFromRedeem(data);
    const role = roleFromRedeem(data);

    return (
        <CandidateChrome companyName={company}>
            <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5 sm:p-8">
                <span className="inline-flex rounded-[99px] bg-[var(--wavvy-brand-tint)] px-2.5 py-1 text-[11px] font-bold text-[var(--wavvy-brand-deep)] sm:text-xs">
                    Invitation
                </span>
                <h1 className="mt-3 text-[22px] font-extrabold leading-tight text-ink sm:text-[28px]">
                    Your Interview with {company}
                </h1>
                <p className="mt-2 text-[13px] font-semibold text-muted-foreground sm:text-base">
                    Role: {role}
                </p>

                {isLoading ? (
                    <p className="mt-6 text-sm text-muted-foreground">Loading invitation…</p>
                ) : error ? (
                    <p className="mt-6 text-sm text-red-700">{(error as Error).message}</p>
                ) : (
                    <>
                        <p className="mt-5 text-[12px] leading-relaxed text-muted-foreground sm:text-[13px]">
                            Thank you for your interest. We use asynchronous interviews so you can
                            record your responses on your schedule.
                        </p>

                        <h2 className="mt-6 text-[14px] font-bold text-ink sm:text-[15px]">
                            What to expect:
                        </h2>
                        <ol className="mt-3 space-y-3">
                            {STEPS.map((s) => (
                                <li key={s.n} className="flex gap-3">
                                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--wavvy-brand-tint)] text-[11px] font-bold text-[var(--wavvy-brand-deep)] sm:text-xs">
                                        {s.n}
                                    </span>
                                    <div>
                                        <p className="text-[13px] font-bold text-ink sm:text-sm">
                                            <span className="sm:hidden">
                                                {'mobileTitle' in s && s.mobileTitle
                                                    ? s.mobileTitle
                                                    : s.title}
                                            </span>
                                            <span className="hidden sm:inline">{s.title}</span>
                                        </p>
                                        <p className="text-[12px] text-muted-foreground sm:hidden">
                                            {s.mobileBody}
                                        </p>
                                        <p className="hidden text-[13px] text-muted-foreground sm:block">
                                            {s.body}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ol>

                        <p className="mt-5 text-[12px] font-medium text-muted-foreground sm:text-[13px]">
                            Total estimated time is ~
                            {data?.recruitment.basicInformation ? '45' : '45'} minutes. You can take
                            ungraded practice questions before beginning.
                        </p>

                        <Button
                            className="mt-6 h-11 w-full rounded-[99px] text-sm font-bold text-[var(--wavvy-ink)] sm:w-auto sm:px-8"
                            onClick={() => navigate(RouteURL.interviewWelcome(token))}
                        >
                            Get Started
                        </Button>
                    </>
                )}
            </div>
        </CandidateChrome>
    );
}

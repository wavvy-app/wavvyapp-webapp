import { useNavigate, useParams } from 'react-router-dom';
import {
    CandidateChrome,
    InfoBanner,
} from '@/components/candidate/CandidateChrome';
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
        <CandidateChrome companyName={company} stepLabel="Invitation" stepShort="Invitation">
            <div className="mx-auto w-full max-w-[680px] rounded-3xl border border-[#e5e5df] bg-white p-5 sm:p-10">
                <h1 className="text-[22px] font-extrabold leading-tight text-[#1a1a1a] sm:text-[28px] sm:leading-[36.4px]">
                    Your Interview with {company}
                </h1>
                <p className="mt-2 text-[14px] font-semibold leading-snug text-[#71717a] sm:text-base sm:leading-[21.9px]">
                    Role: {role}
                </p>

                {isLoading ? (
                    <p className="mt-6 text-sm text-[#71717a]">Loading invitation…</p>
                ) : error ? (
                    <p className="mt-6 text-sm text-[#ef4444]">{(error as Error).message}</p>
                ) : (
                    <>
                        <div className="mt-5 rounded-2xl border border-[#e5e5df] bg-white p-4 sm:p-5">
                            <div className="flex items-center gap-3">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#dce8d0] text-sm font-bold text-[#4b6a4a]">
                                    {company.charAt(0).toUpperCase()}
                                </span>
                                <div>
                                    <p className="text-[13px] font-bold leading-[17.76px] text-[#1a1a1a]">
                                        Sarah Jenkins
                                    </p>
                                    <p className="text-[11px] font-normal leading-[15px] text-[#71717a]">
                                        <span className="sm:hidden">Lead Technical Recruiter</span>
                                        <span className="hidden sm:inline">
                                            Lead Technical Recruiter at {company}
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <p className="mt-4 text-[13px] font-normal leading-[20.8px] text-[#71717a]">
                                &ldquo;Thank you for your interest in joining our team! We use
                                asynchronous interviews so you can record your responses at your
                                own convenience.
                                <span className="hidden sm:inline">
                                    {' '}
                                    It helps us evaluate your technical background fairly and move
                                    forward quickly.
                                </span>
                                &rdquo;
                            </p>
                        </div>

                        <div className="mt-5 sm:rounded-2xl sm:border sm:border-[#e5e5df] sm:bg-[#fafaf9] sm:p-4">
                            <h2 className="text-[15px] font-bold leading-[20.5px] text-[#1a1a1a]">
                                What to expect:
                            </h2>
                            <ol className="mt-3">
                                {STEPS.map((s) => (
                                    <li
                                        key={s.n}
                                        className="flex gap-3 border-b border-[#e7e2d8] py-3 last:border-b-0 sm:gap-4 sm:py-4"
                                    >
                                        <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-[#8fae6f] bg-[#dce8d0] text-[12px] font-bold text-[#4b6a4a]">
                                            {s.n}
                                        </span>
                                        <div>
                                            <p className="text-[14px] font-bold leading-[19.1px] text-[#1a1a1a]">
                                                <span className="sm:hidden">
                                                    {'mobileTitle' in s && s.mobileTitle
                                                        ? s.mobileTitle
                                                        : s.title}
                                                </span>
                                                <span className="hidden sm:inline">{s.title}</span>
                                            </p>
                                            <p className="mt-0.5 text-[12px] font-normal leading-snug text-[#71717a] sm:text-[13px] sm:leading-[18.2px]">
                                                <span className="sm:hidden">{s.mobileBody}</span>
                                                <span className="hidden sm:inline">{s.body}</span>
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <InfoBanner className="mt-5">
                            Total estimated time is ~45 minutes. You can take ungraded practice
                            questions before beginning.
                        </InfoBanner>

                        <Button
                            className="mt-8 h-[43px] w-full rounded-[99px] text-sm font-bold text-[#1a1a1a] sm:h-[47px]"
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

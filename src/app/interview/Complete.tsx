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

/** Figma `hifi-interview-complete` 18:451 (+ mobile named twin; §13.5 dump swap noted). */
export default function InterviewComplete() {
    const { token = '' } = useParams();
    const navigate = useNavigate();
    const { data } = useInviteRedeem(token);
    const company = companyFromRedeem(data);
    const role = roleFromRedeem(data);

    return (
        <CandidateChrome
            companyName={company}
            roleTitle={role}
            mobilePill="Complete"
        >
            <div className="mx-auto w-full max-w-[680px] rounded-3xl border border-[#e5e5df] bg-white p-5 sm:p-10">
                <div className="flex flex-col items-center text-center">
                    <span className="flex size-20 items-center justify-center rounded-full bg-[#dce8d0]">
                        <svg
                            className="size-9 text-[#4b6a4a]"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            aria-hidden
                        >
                            <path
                                d="M5 13l4 4L19 7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </span>
                    <h1 className="mt-5 text-[22px] font-extrabold leading-tight text-[#1a1a1a] sm:text-[32px] sm:leading-[38px]">
                        Interview Complete!
                    </h1>
                    <p className="mt-3 max-w-xl text-[13px] font-normal leading-[18.2px] text-[#71717a] sm:text-sm sm:leading-[19.1px]">
                        <span className="sm:hidden">
                            Thank you for completing your interview. Your submissions are locked
                            and ready for human evaluation.
                        </span>
                        <span className="hidden sm:inline">
                            Thanks for taking the time to complete your interview for {role} at{' '}
                            {company}.
                        </span>
                    </p>
                </div>

                <div className="mt-6 border-t border-[#e5e5df] pt-6">
                    <div className="sm:rounded-2xl sm:border sm:border-[#e5e5df] sm:bg-[#fafaf9] sm:p-4">
                        <p className="text-[15px] font-bold leading-[20.5px] text-[#1a1a1a]">
                            What happens next:
                        </p>
                        <ol className="mt-4 space-y-3">
                            <li className="sm:rounded-xl sm:border sm:border-[#e5e5df] sm:bg-[#fafaf9] sm:p-4">
                                <div className="flex gap-3">
                                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#dce8d0] text-[12px] font-bold text-[#4b6a4a]">
                                        1
                                    </span>
                                    <div>
                                        <p className="text-[14px] font-bold leading-[19.1px] text-[#1a1a1a]">
                                            <span className="sm:hidden">Hiring manager review</span>
                                            <span className="hidden sm:inline">
                                                Our team reviews your interview
                                            </span>
                                        </p>
                                        <p className="mt-1 text-[13px] font-normal leading-[18.2px] text-[#71717a]">
                                            <span className="sm:hidden">
                                                A lead engineer will evaluate your video response
                                                within 48 business hours.
                                            </span>
                                            <span className="hidden sm:inline">
                                                A hiring manager reviews your video responses and
                                                profile. This usually takes up to 48 business
                                                hours.
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li className="sm:rounded-xl sm:border sm:border-[#e5e5df] sm:bg-[#fafaf9] sm:p-4">
                                <div className="flex gap-3">
                                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#dce8d0] text-[12px] font-bold text-[#4b6a4a]">
                                        2
                                    </span>
                                    <div>
                                        <p className="text-[14px] font-bold leading-[19.1px] text-[#1a1a1a]">
                                            <span className="sm:hidden">
                                                Recruiter will contact you
                                            </span>
                                            <span className="hidden sm:inline">
                                                AI assists with highlights
                                            </span>
                                        </p>
                                        <p className="mt-1 text-[13px] font-normal leading-[18.2px] text-[#71717a]">
                                            <span className="sm:hidden">
                                                Sarah Jenkins will reach out via email to discuss
                                                the next in-person coding interview.
                                            </span>
                                            <span className="hidden sm:inline">
                                                Wavvy helps surface key moments so recruiters can
                                                review your interview with clarity and fairness.
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li className="hidden sm:rounded-xl sm:border sm:border-[#e5e5df] sm:bg-[#fafaf9] sm:p-4 sm:block">
                                <div className="flex gap-3">
                                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#dce8d0] text-[12px] font-bold text-[#4b6a4a]">
                                        3
                                    </span>
                                    <div>
                                        <p className="text-[14px] font-bold leading-[19.1px] text-[#1a1a1a]">
                                            Sarah Jenkins will contact you
                                        </p>
                                        <p className="mt-1 text-[13px] font-normal leading-[18.2px] text-[#71717a]">
                                            Sarah will email you with personalized feedback and next
                                            steps.
                                        </p>
                                    </div>
                                </div>
                            </li>
                        </ol>
                    </div>
                </div>

                <InfoBanner className="mt-6 hidden sm:flex">
                    AI highlights support the review, but every submission gets careful human
                    evaluation before a decision is made.
                </InfoBanner>

                <Button
                    className="mt-8 h-[43px] w-full rounded-[99px] text-sm font-extrabold text-[#1a1a1a] sm:h-[47px]"
                    onClick={() => navigate(RouteURL.interviewInvite(token))}
                >
                    Done
                </Button>
            </div>
        </CandidateChrome>
    );
}

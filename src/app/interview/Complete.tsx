import { useNavigate, useParams } from 'react-router-dom';
import { CandidateChrome } from '@/components/candidate/CandidateChrome';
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
        <CandidateChrome companyName={company} roleTitle={role}>
            <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5 sm:p-8">
                <span className="mb-2 inline-flex rounded-[99px] bg-[var(--wavvy-brand-tint)] px-2.5 py-1 text-[11px] font-bold text-[var(--wavvy-brand-deep)] sm:hidden">
                    COMPLETE
                </span>
                <h1 className="text-[18px] font-extrabold text-ink sm:text-[32px]">
                    Interview Complete!
                </h1>
                <p className="mt-2 text-[12px] text-muted-foreground sm:text-[15px]">
                    Thanks for taking the time to complete your interview for {role} at {company}.
                </p>

                <h2 className="mt-6 text-[13px] font-extrabold text-ink sm:text-base">
                    What happens next:
                </h2>
                <ol className="mt-3 space-y-4">
                    <li className="flex gap-3">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--wavvy-brand-tint)] text-[10px] font-bold text-[var(--wavvy-brand-deep)] sm:text-xs">
                            1
                        </span>
                        <div>
                            <p className="text-[12px] font-extrabold text-ink sm:text-sm">
                                Our team reviews your interview
                            </p>
                            <p className="text-[11px] text-muted-foreground sm:text-[13px]">
                                A hiring manager reviews your video responses and profile. This
                                usually takes up to 48 business hours.
                            </p>
                        </div>
                    </li>
                    <li className="flex gap-3">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--wavvy-brand-tint)] text-[10px] font-bold text-[var(--wavvy-brand-deep)] sm:text-xs">
                            2
                        </span>
                        <div>
                            <p className="text-[12px] font-extrabold text-ink sm:text-sm">
                                AI assists with highlights
                            </p>
                            <p className="text-[11px] text-muted-foreground sm:text-[13px]">
                                Wavvy helps surface key moments so recruiters can review your
                                interview with clarity and fairness.
                            </p>
                        </div>
                    </li>
                    <li className="flex gap-3">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--wavvy-brand-tint)] text-[10px] font-bold text-[var(--wavvy-brand-deep)] sm:text-xs">
                            3
                        </span>
                        <div>
                            <p className="text-[12px] font-extrabold text-ink sm:text-sm">
                                Recruiter will contact you
                            </p>
                            <p className="text-[11px] text-muted-foreground sm:text-[13px]">
                                You will receive an email with personalized feedback and next steps.
                            </p>
                        </div>
                    </li>
                </ol>

                <p className="mt-5 text-[11px] font-semibold text-muted-foreground sm:text-[13px]">
                    AI highlights support the review, but every submission gets careful human
                    evaluation before a decision is made.
                </p>

                <Button
                    className="mt-6 h-11 w-full rounded-[99px] font-extrabold text-[var(--wavvy-ink)] sm:w-auto sm:px-10"
                    onClick={() => navigate(RouteURL.interviewInvite(token))}
                >
                    Done
                </Button>
            </div>
        </CandidateChrome>
    );
}

import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CandidateChrome } from '@/components/candidate/CandidateChrome';
import {
    companyFromRedeem,
    roleFromRedeem,
    useInviteRedeem,
} from '@/hooks/app/useInviteRedeem';
import { RouteURL } from '@/routes/paths';

/**
 * Figma desktop `hifi-ai-analysis-loading` 18:601.
 * Mobile twin dump has swapped copy (§13.5) — implement named twin: loading = processing.
 */
export default function InterviewProcessing() {
    const { token = '' } = useParams();
    const navigate = useNavigate();
    const { data } = useInviteRedeem(token);
    const company = companyFromRedeem(data);
    const role = roleFromRedeem(data);

    useEffect(() => {
        const t = window.setTimeout(() => {
            navigate(RouteURL.interviewComplete(token), { replace: true });
        }, 2500);
        return () => window.clearTimeout(t);
    }, [navigate, token]);

    return (
        <CandidateChrome companyName={company} roleTitle={role}>
            <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-6 text-center sm:p-10">
                <span className="mb-2 inline-flex rounded-[99px] bg-[var(--wavvy-brand-tint)] px-2.5 py-1 text-[11px] font-bold text-[var(--wavvy-brand-deep)] sm:hidden">
                    PROCESSING
                </span>
                <h1 className="text-[18px] font-extrabold text-ink sm:text-[24px]">
                    <span className="sm:hidden">Processing Interview...</span>
                    <span className="hidden sm:inline">Processing Your Interview...</span>
                </h1>
                <p className="mt-2 text-[12px] text-muted-foreground sm:text-sm">
                    Our AI is analyzing your responses. This usually takes a few moments.
                </p>
                <ul className="mx-auto mt-6 max-w-sm space-y-2 text-left text-[13px] sm:text-sm">
                    <li className="font-semibold text-ink">Responses recorded successfully</li>
                    <li className="font-semibold text-ink">Audio quality verified</li>
                    <li className="font-semibold text-ink">Generating interview summary...</li>
                    <li className="font-medium text-muted-foreground">Preparing your results</li>
                </ul>
                <p className="mt-6 text-[11px] text-muted-foreground sm:text-[13px]">
                    Please don&apos;t close this window. You&apos;ll be redirected automatically when
                    processing is complete.
                </p>
            </div>
        </CandidateChrome>
    );
}

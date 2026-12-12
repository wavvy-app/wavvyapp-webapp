import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
    CandidateChrome,
    InfoBanner,
} from '@/components/candidate/CandidateChrome';
import {
    companyFromRedeem,
    roleFromRedeem,
    useInviteRedeem,
} from '@/hooks/app/useInviteRedeem';
import { isDev } from '@/lib/is-dev';
import { RouteURL } from '@/routes/paths';

const PROCESSING_REDIRECT_MS = isDev() ? 350 : 2500;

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
        }, PROCESSING_REDIRECT_MS);
        return () => window.clearTimeout(t);
    }, [navigate, token]);

    return (
        <CandidateChrome
            companyName={company}
            roleTitle={role}
            mobilePill="Processing"
        >
            <div className="mx-auto w-full max-w-[640px] rounded-3xl border border-[#e5e5df] bg-white p-5 text-center sm:p-10">
                <div className="mx-auto size-16">
                    <svg
                        viewBox="0 0 64 64"
                        className="size-16 animate-spin"
                        style={{ animationDuration: '1.2s' }}
                        aria-hidden
                    >
                        <circle
                            cx="32"
                            cy="32"
                            r="26"
                            fill="none"
                            stroke="#e5e5df"
                            strokeWidth="6"
                        />
                        <path
                            d="M32 6a26 26 0 0 1 26 26"
                            fill="none"
                            stroke="#8fae6f"
                            strokeWidth="6"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>
                <h1 className="mt-6 text-[20px] font-extrabold leading-tight text-[#1a1a1a] sm:text-2xl sm:leading-[32.8px]">
                    <span className="sm:hidden">Processing Interview...</span>
                    <span className="hidden sm:inline">Processing Your Interview...</span>
                </h1>
                <p className="mt-2 text-[13px] font-normal leading-[18.2px] text-[#71717a] sm:text-sm sm:leading-[19.1px]">
                    <span className="sm:hidden">
                        Our algorithms are safely packing your records and starting supportive
                        highlights.
                    </span>
                    <span className="hidden sm:inline">
                        Our AI is analyzing your responses. This usually takes a few moments.
                    </span>
                </p>

                <div className="mt-6 border-t border-[#e5e5df] pt-6 text-left">
                    <ul className="space-y-3">
                        <li className="flex items-center gap-3 text-[14px] font-semibold leading-[19.1px] text-[#1a1a1a]">
                            <span className="flex size-[18px] items-center justify-center rounded-full bg-[#dce8d0] text-[10px] text-[#4b6a4a]">
                                ✓
                            </span>
                            <span className="sm:hidden">Responses saved securely</span>
                            <span className="hidden sm:inline">
                                Responses recorded successfully
                            </span>
                        </li>
                        <li className="flex items-center gap-3 text-[14px] font-semibold leading-[19.1px] text-[#1a1a1a]">
                            <span className="flex size-[18px] items-center justify-center rounded-full bg-[#dce8d0] text-[10px] text-[#4b6a4a]">
                                ✓
                            </span>
                            Audio quality verified
                        </li>
                        <li className="flex items-center gap-3 text-[14px] font-semibold leading-[19.1px] text-[#1a1a1a]">
                            <span className="size-[18px] rounded-full border-2 border-[#8fae6f] border-t-transparent" />
                            <span className="sm:hidden">Generating summaries...</span>
                            <span className="hidden sm:inline">
                                Generating interview summary...
                            </span>
                        </li>
                        <li className="hidden items-center gap-3 text-[14px] font-medium leading-[19.1px] text-[#71717a] sm:flex">
                            <span className="size-1.5 rounded-full bg-[#a1a19a]" />
                            Preparing your results
                        </li>
                    </ul>
                </div>

                <InfoBanner className="mt-6 text-left">
                    <span className="sm:hidden">
                        Please don&apos;t close this window. You&apos;ll be redirected
                        automatically.
                    </span>
                    <span className="hidden sm:inline">
                        Please don&apos;t close this window. You&apos;ll be redirected
                        automatically when processing is complete.
                    </span>
                </InfoBanner>
            </div>
        </CandidateChrome>
    );
}

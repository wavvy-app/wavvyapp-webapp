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

const HAPPENED = [
    'Your internet connection was temporarily interrupted.',
    'Camera or microphone hardware access was lost.',
];

const FIXES = [
    'Check your Wi-Fi or local ethernet cable.',
    'Verify that your camera & microphone are plugged in.',
    'Try refreshing the page in your browser.',
    'Click Reconnect below to resume seamlessly.',
];

/** Figma `hifi-connection-error` 18:656 + `mobile-connection-error` 18:1459. */
export default function InterviewError() {
    const { token = '' } = useParams();
    const navigate = useNavigate();
    const { data } = useInviteRedeem(token);
    const company = companyFromRedeem(data);
    const role = roleFromRedeem(data);

    return (
        <CandidateChrome companyName={company} roleTitle={role} mobilePill="Error">
            <div className="mx-auto w-full max-w-[800px] rounded-3xl border border-[#e5e5df] bg-white p-5 sm:p-10">
                <div className="flex flex-col items-center text-center">
                    <span className="flex size-16 items-center justify-center rounded-full border border-[#e5e5df] bg-[#f3f4f6]">
                        <svg
                            className="size-7 text-[#4b6a4a]"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden
                        >
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 8v4M12 16h.01" strokeLinecap="round" />
                        </svg>
                    </span>
                    <h1 className="mt-5 text-[22px] font-extrabold leading-tight text-[#1a1a1a] sm:text-[28px] sm:leading-[36.4px]">
                        <span className="sm:hidden">Connection Issue</span>
                        <span className="hidden sm:inline">
                            We noticed a connection issue
                        </span>
                    </h1>
                    <p className="mt-3 max-w-xl text-[13px] font-normal leading-[18.2px] text-[#71717a] sm:text-sm sm:leading-[19.1px]">
                        <span className="sm:hidden">
                            We noticed a disruption with your camera feed or mic connection.
                            Don&apos;t worry — your progress has been cached.
                        </span>
                        <span className="hidden sm:inline">
                            Don&apos;t worry - your progress is saved. Here&apos;s what happened
                            and how to get back on track.
                        </span>
                    </p>
                </div>

                <div className="mt-6 border-t border-[#e5e5df] pt-6">
                    <div className="hidden grid-cols-[320px_1fr] gap-5 sm:grid">
                        <div className="rounded-xl border border-[#e5e5df] bg-[#fafaf9] p-5">
                            <p className="text-[15px] font-bold leading-[20.5px] text-[#1a1a1a]">
                                What happened:
                            </p>
                            <ul className="mt-3 space-y-3 text-[13px] font-normal leading-[18.2px] text-[#71717a]">
                                {HAPPENED.map((item) => (
                                    <li key={item} className="flex gap-2">
                                        <span className="text-[#991b1b]">•</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="rounded-xl border border-[#e5e5df] bg-white p-5">
                            <p className="text-[15px] font-bold leading-[20.5px] text-[#1a1a1a]">
                                What you can do:
                            </p>
                            <ol className="mt-3 space-y-2">
                                {FIXES.map((item, i) => (
                                    <li
                                        key={item}
                                        className={`flex items-start gap-3 rounded-xl border border-[#e5e5df] p-3 ${
                                            i === FIXES.length - 1 ? 'bg-[#f3f4f6]' : 'bg-[#fafaf9]'
                                        }`}
                                    >
                                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#8fae6f] text-[13px] font-bold text-[#1a1a1a]">
                                            {i + 1}
                                        </span>
                                        <span className="text-[14px] font-bold leading-[19.1px] text-[#1a1a1a]">
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>

                    <div className="space-y-2 rounded-xl border border-[#e5e5df] bg-[#fafaf9] p-4 text-left sm:hidden">
                        <p className="text-[14px] font-bold text-[#1a1a1a]">What to do:</p>
                        <p className="text-[12px] font-normal leading-[16.4px] text-[#71717a]">
                            1. Check your Wi-Fi or cellular network connection.
                        </p>
                        <p className="text-[12px] font-normal leading-[16.4px] text-[#71717a]">
                            2. Unplug and reconnect your webcam/mic hardware.
                        </p>
                    </div>
                </div>

                <InfoBanner className="mt-6 hidden sm:flex">
                    Your progress is saved. When you reconnect, you&apos;ll pick up right where
                    you left off.
                </InfoBanner>

                <div className="mt-6 grid grid-cols-2 gap-3">
                    <Button
                        variant="outline"
                        className="h-[43px] rounded-[99px] border-[#e5e5df] bg-white text-sm font-bold text-[#71717a] sm:h-[47px]"
                        onClick={() => navigate(RouteURL.interviewInvite(token))}
                    >
                        <span className="sm:hidden">Exit Flow</span>
                        <span className="hidden sm:inline">Exit</span>
                    </Button>
                    <Button
                        className="h-[43px] rounded-[99px] text-sm font-bold text-[#1a1a1a] sm:h-[47px]"
                        onClick={() => navigate(RouteURL.interviewRecording(token))}
                    >
                        Reconnect
                    </Button>
                </div>
            </div>
        </CandidateChrome>
    );
}

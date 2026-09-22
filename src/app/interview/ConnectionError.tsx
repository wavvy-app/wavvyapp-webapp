import { useNavigate, useParams } from 'react-router-dom';
import { CandidateChrome } from '@/components/candidate/CandidateChrome';
import { Button } from '@/components/ui/Button';
import {
    companyFromRedeem,
    roleFromRedeem,
    useInviteRedeem,
} from '@/hooks/app/useInviteRedeem';
import { RouteURL } from '@/routes/paths';

/** Figma `hifi-connection-error` 18:656 + `mobile-connection-error` 18:1459. */
export default function InterviewError() {
    const { token = '' } = useParams();
    const navigate = useNavigate();
    const { data } = useInviteRedeem(token);
    const company = companyFromRedeem(data);
    const role = roleFromRedeem(data);

    return (
        <CandidateChrome companyName={company} roleTitle={role}>
            <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5 text-center sm:p-8 sm:text-left">
                <span className="inline-flex rounded-[99px] bg-red-100 px-2.5 py-1 text-[11px] font-bold text-red-800 sm:hidden">
                    ERROR
                </span>
                <h1 className="mt-2 text-[18px] font-extrabold text-ink sm:text-[26px]">
                    <span className="sm:hidden">Connection Issue</span>
                    <span className="hidden sm:inline">We noticed a connection issue</span>
                </h1>
                <p className="mt-2 text-[12px] text-muted-foreground sm:text-[15px]">
                    Don&apos;t worry - your progress is saved. Here&apos;s what happened and how to
                    get back on track.
                </p>

                <div className="mt-5 hidden sm:block">
                    <p className="text-sm font-bold text-ink">What happened:</p>
                    <ul className="mt-2 space-y-1 text-[13px] text-muted-foreground">
                        <li>• Your internet connection was temporarily interrupted.</li>
                        <li>• Camera or microphone hardware access was lost.</li>
                    </ul>
                    <p className="mt-4 text-sm font-bold text-ink">What you can do:</p>
                    <ol className="mt-2 space-y-1 text-[14px] text-muted-foreground">
                        <li>
                            <span className="font-extrabold text-ink">1</span> Check your Wi-Fi or
                            local ethernet cable.
                        </li>
                        <li>
                            <span className="font-extrabold text-ink">2</span> Verify that your camera
                            & microphone are plugged in.
                        </li>
                        <li>
                            <span className="font-extrabold text-ink">3</span> Try refreshing the page
                            in your browser.
                        </li>
                        <li>
                            <span className="font-extrabold text-ink">4</span>{' '}
                            <span className="font-bold">Click Reconnect below to resume seamlessly.</span>
                        </li>
                    </ol>
                </div>

                <div className="mt-5 space-y-1 text-left text-[11px] text-muted-foreground sm:hidden">
                    <p className="font-bold text-ink">What to do:</p>
                    <p>1. Check your Wi-Fi or cellular network connection.</p>
                    <p>2. Unplug and reconnect your webcam/mic hardware.</p>
                </div>

                <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <Button
                        variant="outline"
                        className="h-11 rounded-[99px] font-semibold"
                        onClick={() => navigate(RouteURL.interviewInvite(token))}
                    >
                        <span className="sm:hidden">Exit Flow</span>
                        <span className="hidden sm:inline">Exit</span>
                    </Button>
                    <Button
                        className="h-11 rounded-[99px] font-extrabold text-[var(--wavvy-ink)]"
                        onClick={() => navigate(RouteURL.interviewRecording(token))}
                    >
                        Reconnect
                    </Button>
                </div>
            </div>
        </CandidateChrome>
    );
}

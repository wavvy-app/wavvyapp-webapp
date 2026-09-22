import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CandidateChrome } from '@/components/candidate/CandidateChrome';
import { Button } from '@/components/ui/Button';
import {
    companyFromRedeem,
    useInviteRedeem,
} from '@/hooks/app/useInviteRedeem';
import { RouteURL } from '@/routes/paths';

/** Figma `hifi-camera-mic-check` 18:256 + `mobile-camera-mic-check` 18:1142. Practice EVALUATE → next is interview. */
export default function InterviewSetup() {
    const { token = '' } = useParams();
    const navigate = useNavigate();
    const { data } = useInviteRedeem(token);
    const company = companyFromRedeem(data);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [cameraLabel, setCameraLabel] = useState('Camera');
    const [micLabel, setMicLabel] = useState('Microphone');
    const [cameraOk, setCameraOk] = useState(false);
    const [micOk, setMicOk] = useState(false);
    const [minimize, setMinimize] = useState(false);
    const streamRef = useRef<MediaStream | null>(null);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: true,
                    audio: true,
                });
                if (cancelled) {
                    stream.getTracks().forEach((t) => t.stop());
                    return;
                }
                streamRef.current = stream;
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    void videoRef.current.play();
                }
                const devices = await navigator.mediaDevices.enumerateDevices();
                const cam = devices.find((d) => d.kind === 'videoinput');
                const mic = devices.find((d) => d.kind === 'audioinput');
                if (cam?.label) setCameraLabel(cam.label);
                if (mic?.label) setMicLabel(mic.label);
                setCameraOk(true);
                setMicOk(true);
            } catch {
                setCameraOk(false);
                setMicOk(false);
            }
        })();
        return () => {
            cancelled = true;
            streamRef.current?.getTracks().forEach((t) => t.stop());
        };
    }, []);

    return (
        <CandidateChrome
            companyName={company}
            stepLabel="Step 3 of 4: Setup Check"
        >
            <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5 sm:p-8">
                <h1 className="text-[16px] font-extrabold text-ink sm:text-[24px]">
                    <span className="sm:hidden">Device Connections</span>
                    <span className="hidden sm:inline">Camera & Microphone Setup</span>
                </h1>
                <p className="mt-1 text-[11px] text-muted-foreground sm:text-sm">
                    <span className="sm:hidden">Check quality before starting</span>
                    <span className="hidden sm:inline">
                        Let&apos;s check your device connections before recording real responses.
                    </span>
                </p>

                <div className="mt-5 grid gap-4 lg:grid-cols-2">
                    <div className="relative overflow-hidden rounded-xl bg-[var(--wavvy-inverse)] aspect-video">
                        <span className="absolute top-3 left-3 z-10 rounded bg-black/50 px-2 py-0.5 text-[10px] font-bold text-white">
                            LIVE PREVIEW
                        </span>
                        <video
                            ref={videoRef}
                            muted
                            playsInline
                            className="h-full w-full object-cover"
                        />
                    </div>
                    <div>
                        <h2 className="text-[13px] font-bold text-ink sm:text-sm">Device Status</h2>
                        <div className="mt-3 space-y-2">
                            <div className="flex items-center justify-between rounded-xl border border-[var(--wavvy-hairline)] px-3 py-2.5">
                                <span className="text-[12px] text-muted-foreground sm:text-[13px]">
                                    {cameraLabel}
                                </span>
                                <span className="text-[12px] font-bold text-[var(--wavvy-brand-deep)]">
                                    {cameraOk ? 'Active' : 'Unavailable'}
                                </span>
                            </div>
                            <div className="flex items-center justify-between rounded-xl border border-[var(--wavvy-hairline)] px-3 py-2.5">
                                <span className="text-[12px] text-muted-foreground sm:text-[13px]">
                                    {micLabel}
                                </span>
                                <span className="text-[12px] font-bold text-[var(--wavvy-brand-deep)]">
                                    {micOk ? 'Working' : 'Unavailable'}
                                </span>
                            </div>
                        </div>
                        <p className="mt-3 text-[12px] font-bold text-ink">Devices not appearing?</p>
                        <p className="mt-1 text-[11px] text-muted-foreground sm:text-xs">
                            Make sure you&apos;ve granted browser permission to access your webcam
                            and microphone.
                        </p>
                        <label className="mt-4 hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
                            <input
                                type="checkbox"
                                checked={minimize}
                                onChange={(e) => setMinimize(e.target.checked)}
                            />
                            Minimize my camera view during active interview questions.
                        </label>
                    </div>
                </div>

                <div className="mt-6 hidden sm:block">
                    <h2 className="text-[15px] font-bold text-ink">Interview Guidelines & Rules</h2>
                    <ol className="mt-3 space-y-3 text-[12px] text-muted-foreground">
                        <li>
                            <span className="font-bold text-ink">1. Practice Mode</span> — Ungraded
                            practice is EVALUATE / LATER; this path continues to the real interview.
                        </li>
                        <li>
                            <span className="font-bold text-ink">2. Real Interview</span> — Once the
                            real interview starts, treat every prompt as a final submission.
                        </li>
                        <li>
                            <span className="font-bold text-ink">3. Monitoring System</span> — Stay on
                            the interview window while recording.
                        </li>
                    </ol>
                </div>

                <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
                    <Button
                        variant="outline"
                        className="h-11 rounded-[99px] font-semibold"
                        onClick={() => navigate(RouteURL.interviewWelcome(token))}
                    >
                        <span className="sm:hidden">Back</span>
                        <span className="hidden sm:inline">Back to Registration</span>
                    </Button>
                    <Button
                        className="h-11 rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                        onClick={() => {
                            try {
                                sessionStorage.setItem(
                                    `wavvy-minimize-cam-${token}`,
                                    minimize ? '1' : '0',
                                );
                            } catch {
                                /* ignore */
                            }
                            navigate(RouteURL.interviewRecording(token));
                        }}
                    >
                        <span className="sm:hidden">Continue</span>
                        <span className="hidden sm:inline">Continue to Practice →</span>
                    </Button>
                </div>
            </div>
        </CandidateChrome>
    );
}

import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, AudioLines, Check, Video } from 'lucide-react';
import {
    CandidateChrome,
    ProgressDots,
} from '@/components/candidate/CandidateChrome';
import { Button } from '@/components/ui/Button';
import {
    companyFromRedeem,
    useInviteRedeem,
} from '@/hooks/app/useInviteRedeem';
import { RouteURL } from '@/routes/paths';

const RULES = [
    {
        title: '1. Practice Mode',
        body: 'You can record unlimited ungraded practice runs. Take your time to get comfortable speaking and structuring system designs before committing.',
    },
    {
        title: '2. Real Interview',
        body: 'Once the real interview starts, you cannot restart questions or redo recordings. Treat every prompt as an active final submission.',
    },
    {
        title: '3. Monitoring System',
        body: 'To maintain honesty, tab switching, exiting fullscreen, or losing your face detection triggers system warnings. Three warnings flag review.',
    },
];

/** Figma `hifi-camera-mic-check` 18:256 + `mobile-camera-mic-check` 18:1142. */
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
            stepShort="Step 3 of 4"
        >
            <div className="mx-auto w-full max-w-[1000px] rounded-3xl border border-[#e5e5df] bg-white p-5 sm:p-10">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h1 className="text-[18px] font-extrabold leading-tight text-[#1a1a1a] sm:text-2xl sm:leading-[32.8px]">
                            <span className="sm:hidden">Device Connections</span>
                            <span className="hidden sm:inline">
                                Camera &amp; Microphone Setup
                            </span>
                        </h1>
                        <p className="mt-1 text-[13px] font-normal leading-snug text-[#71717a] sm:text-sm sm:leading-[19.1px]">
                            <span className="sm:hidden">Check quality before starting</span>
                            <span className="hidden sm:inline">
                                Let&apos;s check your device connections before recording real
                                responses.
                            </span>
                        </p>
                    </div>
                    <ProgressDots activeIndex={3} className="mt-2 shrink-0" />
                </div>

                <div className="mt-6 grid gap-5 lg:grid-cols-[516px_minmax(0,1fr)] lg:gap-6">
                    <div className="relative overflow-hidden rounded-2xl bg-[#1e1f1a] aspect-video lg:aspect-[516/361]">
                        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4">
                            <Video className="size-9 text-white/40" aria-hidden />
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-[12px] font-bold text-white">
                                <span className="size-1.5 rounded-full bg-[#ef4444]" />
                                LIVE PREVIEW
                            </span>
                        </div>
                        <div
                            className="absolute bottom-3 left-3 z-10 flex items-end gap-[2px]"
                            aria-hidden
                        >
                            {[8, 14, 10, 18, 12, 22, 16, 26, 14, 20, 12, 18, 10, 16, 8, 14, 10, 12, 6, 10].map(
                                (h, i) => (
                                    <span
                                        key={i}
                                        className="w-[2px] rounded-sm bg-[#8fae6f]"
                                        style={{ height: h }}
                                    />
                                ),
                            )}
                        </div>
                        <video
                            ref={videoRef}
                            muted
                            playsInline
                            className="h-full w-full object-cover"
                        />
                    </div>

                    <div className="space-y-4">
                        <div className="rounded-2xl border border-[#e5e5df] p-4">
                            <h2 className="text-[15px] font-bold leading-[20.5px] text-[#1a1a1a]">
                                Device Status
                            </h2>
                            <div className="mt-3 space-y-2.5">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="inline-flex items-center gap-2 text-[14px] font-normal text-[#1a1a1a]">
                                        <Video className="size-4 text-[#71717a]" aria-hidden />
                                        {cameraLabel}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-[14px] font-bold text-[#4b6a4a]">
                                        <Check className="size-3.5" aria-hidden />
                                        {cameraOk ? 'Active' : 'Unavailable'}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between gap-3">
                                    <span className="inline-flex items-center gap-2 text-[14px] font-normal text-[#1a1a1a]">
                                        <AudioLines className="size-4 text-[#71717a]" aria-hidden />
                                        {micLabel}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-[14px] font-bold text-[#4b6a4a]">
                                        <Check className="size-3.5" aria-hidden />
                                        {micOk ? 'Working' : 'Unavailable'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-[#e5e5df] p-4">
                            <p className="text-[14px] font-bold leading-[19.1px] text-[#1a1a1a]">
                                Devices not appearing?
                            </p>
                            <p className="mt-1 text-[13px] font-normal leading-[18.2px] text-[#71717a]">
                                <span className="sm:hidden">
                                    Verify browser security permissions have webcam/mic access
                                    allowed.
                                </span>
                                <span className="hidden sm:inline">
                                    Make sure you&apos;ve granted browser permission to access your
                                    webcam and microphone. Try reloading the window or checking
                                    system preferences if devices remain locked.
                                </span>
                            </p>
                        </div>

                        <label className="hidden items-start gap-2 text-[13px] font-normal leading-[17.76px] text-[#71717a] sm:flex">
                            <input
                                type="checkbox"
                                checked={minimize}
                                onChange={(e) => setMinimize(e.target.checked)}
                                className="mt-0.5 size-4 shrink-0 rounded border-[#e5e5df] accent-[#8fae6f]"
                            />
                            Minimize my camera view during active interview questions.
                        </label>
                    </div>
                </div>

                <div className="mt-8 hidden sm:block">
                    <h2 className="text-[15px] font-bold leading-[20.5px] text-[#1a1a1a]">
                        Interview Guidelines &amp; Rules
                    </h2>
                    <div className="mt-4 grid gap-4 md:grid-cols-3 md:items-start">
                        {RULES.map((r) => (
                            <div
                                key={r.title}
                                className="rounded-2xl border border-[#e5e5df] bg-[#fafaf9] p-5"
                            >
                                <p className="text-[14px] font-bold leading-[19.1px] text-[#1a1a1a]">
                                    {r.title}
                                </p>
                                <p className="mt-2 text-[13px] font-normal leading-[18.2px] text-[#71717a]">
                                    {r.body}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-8 flex items-center justify-between gap-3">
                    <button
                        type="button"
                        className="inline-flex items-center gap-2 text-[14px] font-semibold leading-[19.1px] text-[#71717a] hover:text-[#1a1a1a]"
                        onClick={() => navigate(RouteURL.interviewRegistration(token))}
                    >
                        <ArrowLeft className="size-3.5" aria-hidden />
                        <span className="sm:hidden">Back</span>
                        <span className="hidden sm:inline">Back to Registration</span>
                    </button>
                    <Button
                        className="h-[43px] rounded-[99px] px-6 text-sm font-bold text-[#1a1a1a] sm:h-[47px]"
                        onClick={() => {
                            try {
                                sessionStorage.setItem(
                                    `wavvy-minimize-cam-${token}`,
                                    minimize ? '1' : '0',
                                );
                            } catch {
                                /* ignore */
                            }
                            navigate(RouteURL.interviewPractice(token));
                        }}
                    >
                        <span className="sm:hidden">Continue</span>
                        <span className="hidden sm:inline">Continue to Practice</span>
                        <ArrowRight className="hidden size-4 sm:block" aria-hidden />
                    </Button>
                </div>
            </div>
        </CandidateChrome>
    );
}

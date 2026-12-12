import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Camera, Sparkles } from 'lucide-react';
import { RouteURL } from '@/routes/paths';
import {
    CandidateChrome,
    ProgressDots,
} from '@/components/candidate/CandidateChrome';
import { Button } from '@/components/ui/Button';
import {
    companyFromRedeem,
    useInviteRedeem,
} from '@/hooks/app/useInviteRedeem';

const HOW_IT_WORKS = [
    'Read the prompt and collect your notes.',
    "Click 'Start Recording Practice' to begin video feedback stream.",
    'Record your mock response naturally (aim for 1-2 minutes).',
    'Click stop to play back and review. Try as many times as you like.',
];

/**
 * Figma `hifi-practice-question` 18:367 (desktop 1100) + `mobile-practice-question` 18:1224.
 */
export default function Practice(): React.ReactElement {
    const navigate = useNavigate();
    const { token } = useParams<{ token: string }>();
    const { data } = useInviteRedeem(token || '');
    const company = companyFromRedeem(data);

    const videoRef = useRef<HTMLVideoElement>(null);
    const [isRecording, setIsRecording] = useState(false);
    const [recordedTime, setRecordedTime] = useState(0);
    const [cameraActive, setCameraActive] = useState(false);

    useEffect(() => {
        let stream: MediaStream | null = null;
        navigator.mediaDevices
            ?.getUserMedia({ video: true, audio: true })
            .then((s) => {
                stream = s;
                if (videoRef.current) {
                    videoRef.current.srcObject = s;
                }
                setCameraActive(true);
            })
            .catch(() => {
                setCameraActive(false);
            });

        return () => {
            if (stream) {
                stream.getTracks().forEach((t) => t.stop());
            }
        };
    }, []);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isRecording) {
            interval = setInterval(() => {
                setRecordedTime((prev) => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isRecording]);

    const handleToggleRecord = () => {
        if (isRecording) {
            setIsRecording(false);
        } else {
            setIsRecording(true);
            setRecordedTime(0);
        }
    };

    const handleRerecord = () => {
        setIsRecording(false);
        setRecordedTime(0);
    };

    const handleBeginReal = () => {
        if (token) navigate(RouteURL.interviewRecording(token));
    };

    const handleBack = () => {
        if (token) navigate(RouteURL.interviewSetup(token));
    };

    return (
        <CandidateChrome
            companyName={company}
            stepLabel="Step 4 of 4: Practice Session"
            stepShort="Step 4 of 4"
        >
            <div className="mx-auto w-full max-w-[1100px] rounded-3xl border border-[#e5e5df] bg-white p-5 sm:p-10">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h1 className="text-[18px] font-extrabold leading-tight text-[#1a1a1a] sm:text-2xl sm:leading-[32.8px]">
                            <span className="sm:hidden">Practice Session</span>
                            <span className="hidden sm:inline">Ungraded Practice Session</span>
                        </h1>
                        <p className="mt-1 text-[13px] font-normal leading-snug text-[#71717a] sm:text-sm sm:leading-[19.1px]">
                            <span className="sm:hidden">Ungraded mock run</span>
                            <span className="hidden sm:inline">
                                Test your speech clarity and presentation setup. This recording is
                                not saved.
                            </span>
                        </p>
                    </div>
                    <ProgressDots activeIndex={4} className="mt-2 shrink-0" />
                </div>

                <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#dce8d0] p-4 text-[13px] font-medium leading-[18.2px] text-[#4b6a4a]">
                    <Sparkles className="mt-0.5 size-[18px] shrink-0" aria-hidden />
                    <span>
                        <strong>Ungraded Practice:</strong>{' '}
                        <span className="hidden md:inline">
                            This practice question won&apos;t be scored, shared, or analyzed by
                            recruiters.
                        </span>
                        <span className="md:hidden">
                            This response won&apos;t be saved, scored, or analyzed by hiring
                            managers.
                        </span>
                    </span>
                </div>

                <div className="mt-6 grid gap-5 lg:grid-cols-[1.26fr_1fr]">
                    <div className="rounded-2xl border border-[#e5e5df] bg-[#fafaf9] p-5">
                        <span className="text-[12px] font-bold uppercase tracking-wide text-[#4b6a4a]">
                            Practice Question
                        </span>
                        <h2 className="mt-2 text-[17px] font-bold leading-snug text-[#1a1a1a] sm:text-xl sm:leading-[27px]">
                            Tell us about yourself and what interests you about this role at{' '}
                            {company}.
                        </h2>
                        <div className="mt-5 hidden border-t border-[#e5e5df] pt-4 sm:block">
                            <p className="text-[14px] font-bold text-[#1a1a1a]">How it works:</p>
                            <ol className="mt-3 space-y-2 text-[13px] font-normal leading-[17.76px] text-[#71717a]">
                                {HOW_IT_WORKS.map((step, i) => (
                                    <li key={step} className="flex gap-2">
                                        <span className="font-bold text-[#1a1a1a]">{i + 1}.</span>
                                        <span>{step}</span>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>

                    <div>
                        <div className="relative aspect-[442/281] overflow-hidden rounded-2xl bg-[#1e1f1a]">
                            <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-bold text-white">
                                <span
                                    className={`size-1.5 rounded-full ${
                                        isRecording ? 'bg-[#ef4444]' : 'bg-[#8fae6f]'
                                    }`}
                                />
                                {isRecording
                                    ? `RECORDING ${Math.floor(recordedTime / 60)}:${String(
                                          recordedTime % 60,
                                      ).padStart(2, '0')}`
                                    : 'CAMERA ON'}
                            </span>
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                muted
                                className="h-full w-full object-cover"
                            />
                            {!cameraActive && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Camera className="size-9 text-white/30" aria-hidden />
                                </div>
                            )}
                        </div>

                        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                            <Button
                                className="h-[43px] flex-1 rounded-[99px] text-sm font-bold text-[#1a1a1a] sm:h-[47px]"
                                onClick={handleToggleRecord}
                            >
                                {isRecording ? 'Stop Recording' : 'Start Recording Practice'}
                            </Button>
                            <Button
                                variant="outline"
                                className="h-[43px] flex-1 rounded-[99px] border-[#e5e5df] bg-white text-sm font-bold text-[#1a1a1a] sm:h-[47px]"
                                onClick={handleRerecord}
                            >
                                Re-record Response
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="mt-6 sm:rounded-2xl sm:border sm:border-[#e5e5df] sm:bg-[#fafaf9] sm:p-5 lg:p-6">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div>
                            <h3 className="text-[15px] font-bold leading-[20.5px] text-[#1a1a1a]">
                                Ready for the real interview?
                            </h3>
                            <p className="mt-1.5 max-w-xl text-[13px] font-normal leading-[18.2px] text-[#71717a]">
                                <span className="sm:hidden">
                                    Pressing &apos;Begin Real Interview&apos; initiates fullscreen
                                    compliance logs and starts your active scorecard.
                                </span>
                                <span className="hidden sm:inline">
                                    Practice rounds are completely ungraded and won&apos;t affect
                                    your pipeline scorecard. Once you press &apos;Begin Real
                                    Interview&apos;, the automated system initiates fullscreen
                                    checks and your first active recorded query starts.
                                </span>
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={handleBeginReal}
                            className="h-[47px] shrink-0 rounded-[99px] bg-[#1e1f1a] px-6 text-sm font-bold text-white transition-colors hover:bg-black"
                        >
                            Begin Real Interview
                        </button>
                    </div>
                </div>

                <div className="mt-6 hidden sm:block">
                    <button
                        type="button"
                        onClick={handleBack}
                        className="inline-flex items-center gap-2 text-[14px] font-semibold leading-[19.1px] text-[#71717a] hover:text-[#1a1a1a]"
                    >
                        <ArrowLeft className="size-3.5" aria-hidden />
                        Back to Setup
                    </button>
                </div>
            </div>
        </CandidateChrome>
    );
}

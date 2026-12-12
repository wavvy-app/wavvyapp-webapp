import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { CircleAlert } from 'lucide-react';
import { toast } from 'sonner';
import { WavvyAPI } from '@/api/base/config';
import type { IInterviewSession } from '@/api/core/interview';
import { CandidateChrome } from '@/components/candidate/CandidateChrome';
import { Button } from '@/components/ui/Button';
import {
    companyFromRedeem,
    roleFromRedeem,
    useInviteRedeem,
} from '@/hooks/app/useInviteRedeem';
import { RouteURL } from '@/routes/paths';

function formatTime(totalSeconds: number) {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
}

const WAVE_HEIGHTS = [
    12, 24, 18, 28, 14, 8, 22, 32, 16, 26, 30, 18, 10, 24, 14, 28, 8, 18, 12, 24,
];

/** Figma `hifi-ai-interview-recording` 18:510 + `mobile-ai-interview-recording` 18:1286. */
export default function InterviewRecording() {
    const { token = '' } = useParams();
    const navigate = useNavigate();
    const { data: invite } = useInviteRedeem(token);
    const company = companyFromRedeem(invite);
    const role = roleFromRedeem(invite);

    const [session, setSession] = useState<IInterviewSession | null>(null);
    const [index, setIndex] = useState(0);
    const [answerSeconds, setAnswerSeconds] = useState(180);
    const [readingSeconds, setReadingSeconds] = useState(28);
    const [submitting, setSubmitting] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const recorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);

    const startSession = useMutation({
        mutationFn: async () => {
            const res = await WavvyAPI.interview.start({ inviteToken: token, practice: false });
            if (res.error) throw new Error(res.message || 'Could not start interview');
            return res.data as IInterviewSession;
        },
        onSuccess: (s) => {
            setSession(s);
            setIndex(s.currentQuestionIndex || 0);
        },
        onError: (e: Error) => {
            toast.error(e.message);
            navigate(RouteURL.interviewError(token));
        },
    });

    useEffect(() => {
        startSession.mutate();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [token]);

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
                const recorder = new MediaRecorder(stream);
                chunksRef.current = [];
                recorder.ondataavailable = (ev) => {
                    if (ev.data.size) chunksRef.current.push(ev.data);
                };
                recorder.start(1000);
                recorderRef.current = recorder;
            } catch {
                navigate(RouteURL.interviewError(token));
            }
        })();
        return () => {
            cancelled = true;
            recorderRef.current?.stop();
            streamRef.current?.getTracks().forEach((t) => t.stop());
        };
    }, [navigate, token]);

    useEffect(() => {
        setAnswerSeconds(180);
        setReadingSeconds(28);
        const id = window.setInterval(() => {
            setAnswerSeconds((s) => (s > 0 ? s - 1 : 0));
        }, 1000);
        return () => window.clearInterval(id);
    }, [index]);

    const questions = session?.questions || [];
    const question = questions[index];
    const total = questions.length || 1;

    const tips = useMemo(
        () => [
            {
                lead: 'Use the STAR method:',
                body: ' Describe the Situation, the Task at hand, the Action you took, and the final Result.',
            },
            {
                lead: '',
                body: 'Be specific about your contributions and highlight personal technical learnings or collaboration techniques.',
            },
            {
                lead: '',
                body: 'Speak clearly, maintain eye contact with your camera, and take your time to formulate your thoughts.',
            },
        ],
        [],
    );

    const submitResponse = useCallback(async () => {
        if (!session || !question || submitting) return;
        setSubmitting(true);
        try {
            recorderRef.current?.stop();
            const blob = new Blob(chunksRef.current, { type: 'video/webm' });
            const init = await WavvyAPI.interview.initUpload({
                sessionId: session.id,
                inviteToken: token,
                contentType: 'video/webm',
                kind: 'recording',
            });
            const key =
                (init.data as { key?: string })?.key ||
                `dev/${session.id}-q${question.id}.webm`;
            if (!init.error && (init.data as { uploadUrl?: string })?.uploadUrl) {
                try {
                    await fetch((init.data as { uploadUrl: string }).uploadUrl, {
                        method: 'PUT',
                        body: blob,
                        headers: { 'Content-Type': 'video/webm' },
                    });
                } catch {
                    /* isDev upload URL may be invalid — still progress */
                }
            }
            await WavvyAPI.interview.completeUpload({
                sessionId: session.id,
                inviteToken: token,
                key,
                kind: 'recording',
            });
            await WavvyAPI.interview.progress(session.id, {
                currentQuestionIndex: index + 1,
                answer: {
                    questionId: question.id,
                    mediaKey: key,
                    durationSeconds: 180 - answerSeconds,
                },
            });

            if (index + 1 >= total) {
                await WavvyAPI.interview.complete(session.id);
                navigate(RouteURL.interviewProcessing(token));
            } else {
                setIndex((i) => i + 1);
                chunksRef.current = [];
                if (streamRef.current) {
                    const recorder = new MediaRecorder(streamRef.current);
                    recorder.ondataavailable = (ev) => {
                        if (ev.data.size) chunksRef.current.push(ev.data);
                    };
                    recorder.start(1000);
                    recorderRef.current = recorder;
                }
            }
        } catch (e) {
            toast.error(e instanceof Error ? e.message : 'Submit failed');
            navigate(RouteURL.interviewError(token));
        } finally {
            setSubmitting(false);
        }
    }, [answerSeconds, index, navigate, question, session, submitting, token, total]);

    return (
        <CandidateChrome
            companyName={company}
            roleTitle={role}
            mobilePill="Live"
        >
            <div className="mx-auto w-full max-w-[1280px]">
                <div className="mb-8 hidden border-y border-[#fecaca] bg-[#fee2e2] py-2.5 text-[13px] font-semibold leading-[17.76px] text-[#991b1b] sm:-mx-5 sm:-mt-8 sm:block sm:px-5 lg:-mx-20 lg:-mt-12 lg:px-20">
                    <span className="flex items-start gap-2">
                        <CircleAlert className="mt-px size-4 shrink-0" aria-hidden />
                        <span>
                            Warning – Strike 1 of 3: Tab switching detected. Please stay on the
                            interview window. 2 more warnings will end your interview.
                        </span>
                    </span>
                </div>

                <div className="grid gap-6 lg:grid-cols-[728px_520px] lg:gap-8">
                    <div>
                        <div className="flex items-center justify-between gap-3">
                            <span className="inline-flex items-center gap-2 text-[14px] font-bold text-[#ef4444]">
                                <span className="size-2 rounded-full bg-[#ef4444]" />
                                LIVE RECORDING
                            </span>
                            <span className="text-[14px] font-normal text-[#71717a]">
                                Question {Math.min(index + 1, total)} of {total}
                            </span>
                        </div>

                        <div className="mt-4 rounded-2xl border border-[#e5e5df] bg-white p-5">
                            <p className="text-[12px] font-bold uppercase tracking-wide text-[#4b6a4a]">
                                <span className="sm:hidden">Question</span>
                                <span className="hidden sm:inline">Current Question</span>
                            </p>
                            <h1 className="mt-3 text-[17px] font-bold leading-snug text-[#1a1a1a] sm:text-xl sm:leading-[27px]">
                                {question?.prompt || 'Loading question…'}
                            </h1>
                        </div>

                        <div className="mt-4 hidden rounded-2xl border border-[#e5e5df] bg-white p-5 sm:block">
                            <p className="text-[12px] font-bold uppercase tracking-wide text-[#71717a]">
                                Tips for your answer
                            </p>
                            <ul className="mt-3 space-y-3 text-[14px] font-normal leading-[19.1px] text-[#71717a]">
                                {tips.map((t) => (
                                    <li key={t.body} className="flex gap-2">
                                        <span className="text-[#71717a]">•</span>
                                        <span>
                                            {t.lead ? (
                                                <>
                                                    <strong className="font-bold text-[#1a1a1a]">
                                                        {t.lead}
                                                    </strong>
                                                    {t.body}
                                                </>
                                            ) : (
                                                t.body
                                            )}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div>
                        <div className="relative aspect-[520/340] overflow-hidden rounded-2xl bg-[#1e1f1a]">
                            <video
                                ref={videoRef}
                                muted
                                playsInline
                                className="h-full w-full object-cover"
                            />
                            <div
                                className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
                                aria-hidden
                            >
                                <span className="relative flex size-[150px] items-center justify-center rounded-full border-2 border-dashed border-white/[0.14] sm:size-[180px]">
                                    <span className="size-[100px] rounded-full bg-white/[0.07] ring-1 ring-white/[0.14] sm:size-[120px]" />
                                </span>
                                <span className="absolute left-[18%] top-[14%] h-6 w-6 border-l-2 border-t-2 border-white/30 sm:h-8 sm:w-8" />
                                <span className="absolute right-[18%] top-[14%] h-6 w-6 border-r-2 border-t-2 border-white/30 sm:h-8 sm:w-8" />
                                <span className="absolute bottom-[14%] left-[18%] h-6 w-6 border-b-2 border-l-2 border-white/30 sm:h-8 sm:w-8" />
                                <span className="absolute bottom-[14%] right-[18%] h-6 w-6 border-b-2 border-r-2 border-white/30 sm:h-8 sm:w-8" />
                            </div>
                            <span className="absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 sm:bottom-5 sm:left-5 sm:top-auto">
                                <span className="flex size-5 items-center justify-center rounded-full bg-white/20">
                                    <span className="size-3 rounded-full bg-white/40" />
                                </span>
                                <span className="rounded bg-[#ef4444] px-1.5 py-0.5 text-[11px] font-bold leading-[15px] text-white">
                                    LIVE
                                </span>
                            </span>
                            <span className="absolute bottom-3 right-3 z-20 hidden text-[12px] font-semibold text-[#a1a19a] sm:block">
                                Hide Camera Preview
                            </span>
                            <div
                                className="absolute bottom-3 left-3 z-20 flex items-end gap-[2px] sm:hidden"
                                aria-hidden
                            >
                                {[10, 16, 8, 20, 12, 24, 14, 18, 10, 22, 12, 16, 8, 14, 10].map(
                                    (h, i) => (
                                        <span
                                            key={i}
                                            className="w-[2px] rounded-sm bg-[#8fae6f]"
                                            style={{ height: h }}
                                        />
                                    ),
                                )}
                            </div>
                        </div>

                        <div className="mt-4 hidden rounded-2xl border border-[#e5e5df] bg-white p-5 sm:block">
                            <div className="flex items-center justify-between">
                                <p className="text-[14px] font-normal text-[#1a1a1a]">
                                    Wavvy Assistant listening...
                                </p>
                                <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    aria-hidden
                                >
                                    <rect x="1" y="5" width="2" height="4" rx="1" fill="#71717a" />
                                    <rect x="5" y="3" width="2" height="8" rx="1" fill="#71717a" />
                                    <rect x="9" y="5" width="2" height="4" rx="1" fill="#71717a" />
                                </svg>
                            </div>
                            <div className="mt-4 flex h-8 items-end justify-center gap-1">
                                {WAVE_HEIGHTS.map((h, i) => (
                                    <span
                                        key={i}
                                        className="w-[3px] rounded-sm bg-[#8fae6f]"
                                        style={{ height: h }}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between text-[14px] leading-[19.1px]">
                            <span className="text-[#71717a]">Reading Time:</span>
                            <span className="font-bold text-[#1a1a1a]">
                                {formatTime(readingSeconds)} / 0:30
                            </span>
                        </div>
                        <div className="mt-2 flex items-center justify-between text-[14px] leading-[19.1px]">
                            <span className="text-[#71717a]">Answer Time:</span>
                            <span className="font-bold text-[#1a1a1a]">
                                {formatTime(answerSeconds)}
                            </span>
                        </div>

                        <Button
                            className="mt-4 h-[42px] w-full rounded-[99px] text-sm font-bold text-[#1a1a1a]"
                            loading={submitting || startSession.isPending}
                            onClick={() => void submitResponse()}
                        >
                            Submit Response
                        </Button>
                    </div>
                </div>
            </div>
        </CandidateChrome>
    );
}

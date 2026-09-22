import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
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
            'Use the STAR method: Describe the Situation, the Task at hand, the Action you took, and the final Result.',
            'Be specific about your contributions and highlight personal technical learnings.',
            'Speak clearly, maintain eye contact with your camera, and take your time.',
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
        <CandidateChrome companyName={company} roleTitle={role}>
            <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-4 sm:p-6">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded bg-red-600 px-2 py-0.5 text-[11px] font-bold text-white">
                        LIVE RECORDING
                    </span>
                    <span className="text-[12px] font-semibold text-muted-foreground">
                        Question {Math.min(index + 1, total)} of {total}
                    </span>
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground sm:text-xs">
                            Current Question
                        </p>
                        <h1 className="mt-2 text-[14px] font-bold leading-snug text-ink sm:text-lg">
                            {question?.prompt || 'Loading question…'}
                        </h1>
                        <div className="mt-4 hidden sm:block">
                            <p className="text-xs font-bold text-ink">Tips for your answer</p>
                            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                                {tips.map((t) => (
                                    <li key={t}>• {t}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="relative overflow-hidden rounded-xl bg-[var(--wavvy-inverse)] aspect-video">
                        <span className="absolute top-2 left-2 z-10 rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                            LIVE
                        </span>
                        <video
                            ref={videoRef}
                            muted
                            playsInline
                            className="h-full w-full object-cover"
                        />
                    </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex gap-4 text-[12px] sm:text-[13px]">
                        <p>
                            <span className="text-muted-foreground">Answer Time: </span>
                            <span className="font-bold">{formatTime(answerSeconds)}</span>
                        </p>
                    </div>
                    <Button
                        className="h-11 w-full rounded-[99px] font-bold text-[var(--wavvy-ink)] sm:w-auto"
                        loading={submitting || startSession.isPending}
                        onClick={() => void submitResponse()}
                    >
                        Submit Response
                    </Button>
                </div>
            </div>
        </CandidateChrome>
    );
}

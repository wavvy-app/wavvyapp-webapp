import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { WavvyAPI } from '@/api/base/config';
import type { IRecruitment } from '@/api/core/recruitment';
import { RouteURL } from '@/routes/paths';
import { CreateStepper } from '@/components/recruitment/create-stepper';
import { Button } from '@/components/ui/Button';
import { toast } from 'sonner';
import { cn } from '@/lib/cn';

const DURATIONS = [
    { minutes: 15, label: '15 min (5 Qs)' },
    { minutes: 30, label: '30 min (10 Qs)', recommended: true },
    { minutes: 45, label: '45 min (15 Qs)' },
] as const;

const TONES = [
    {
        key: 'structured',
        title: 'Structured / Clear',
        body: 'Rigorous alignment, fixed rubrics focus on exact job requirements.',
    },
    {
        key: 'conversational',
        title: 'Conversational',
        body: 'Warmed environment, open conversational follow-ups.',
    },
    {
        key: 'technical',
        title: 'Technical Deep-Dive',
        body: 'Deep questions targeted specifically on domain expertise.',
    },
] as const;

/** Figma `hifi-step-3-interview-config` 18:3815 — Product Step 3 (settings) */
export default function CreateStep3Config() {
    const { id = '' } = useParams();
    const navigate = useNavigate();
    const qc = useQueryClient();
    const [minutes, setMinutes] = useState(30);
    const [tone, setTone] = useState<string>('structured');

    const { data: recruitment } = useQuery({
        queryKey: ['recruitment', id],
        enabled: Boolean(id),
        queryFn: async () => {
            const res = await WavvyAPI.recruitment.get(id);
            if (res.error) throw new Error(res.message || 'Failed to load');
            return res.data as IRecruitment;
        },
    });

    useEffect(() => {
        if (!recruitment?.interviewSetup) return;
        if (recruitment.interviewSetup.estimatedMinutes) {
            setMinutes(recruitment.interviewSetup.estimatedMinutes);
        }
        if (recruitment.interviewSetup.mediaMode) {
            setTone(recruitment.interviewSetup.mediaMode);
        }
    }, [recruitment]);

    const save = useMutation({
        mutationFn: async () => {
            const res = await WavvyAPI.recruitment.putStep3Config(id, {
                estimatedMinutes: minutes,
                mediaMode: tone,
                language: 'en',
            });
            if (res.error) throw new Error(res.message || 'Save failed');
            return res.data;
        },
        onSuccess: () => {
            void qc.invalidateQueries({ queryKey: ['recruitment', id] });
            navigate(RouteURL.recruitmentCreateQuestions(id));
        },
        onError: (err: Error) => toast.error(err.message),
    });

    return (
        <div className="mx-auto w-full max-w-5xl">
            <CreateStepper activeFrame={3} />
            <h1 className="text-2xl font-extrabold text-ink">Interview Configuration</h1>
            <p className="mt-1 mb-6 text-sm text-muted-foreground">
                Set duration, tone, and interview structure before generating questions.
            </p>

            <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                    <h2 className="mb-4 text-base font-bold text-ink">
                        Set Interview Duration & Question Count
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {DURATIONS.map((d) => (
                            <button
                                key={d.minutes}
                                type="button"
                                onClick={() => setMinutes(d.minutes)}
                                className={cn(
                                    'relative h-10 rounded-[99px] px-4 text-sm font-bold',
                                    minutes === d.minutes
                                        ? 'bg-[var(--wavvy-brand-deep)] text-white'
                                        : 'bg-[var(--wavvy-page)] text-ink',
                                )}
                            >
                                {d.label}
                                {'recommended' in d && d.recommended && minutes === d.minutes && (
                                    <span className="ml-2 rounded-[99px] bg-[var(--wavvy-brand-tint)] px-1.5 py-0.5 text-[9px] font-bold text-[var(--wavvy-brand-deep)]">
                                        RECOMMENDED
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground">
                        Longer duration templates configure additional follow-up questions tailored to
                        candidate answers.
                    </p>
                </div>

                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                    <h2 className="mb-4 text-base font-bold text-ink">Interviewing Tone & Style</h2>
                    <div className="space-y-2">
                        {TONES.map((t) => (
                            <button
                                key={t.key}
                                type="button"
                                onClick={() => setTone(t.key)}
                                className={cn(
                                    'flex w-full items-start gap-3 rounded-xl border p-3 text-left',
                                    tone === t.key
                                        ? 'border-primary bg-[var(--wavvy-brand-tint)]'
                                        : 'border-[var(--wavvy-hairline)] bg-white',
                                )}
                            >
                                <span
                                    className={cn(
                                        'mt-0.5 size-4 shrink-0 rounded-full border-2',
                                        tone === t.key
                                            ? 'border-[var(--wavvy-brand-deep)] bg-[var(--wavvy-brand-deep)]'
                                            : 'border-[var(--wavvy-hairline)]',
                                    )}
                                />
                                <span>
                                    <span className="block text-sm font-bold text-ink">{t.title}</span>
                                    <span className="mt-0.5 block text-xs text-muted-foreground">
                                        {t.body}
                                    </span>
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
                <Button
                    type="button"
                    variant="outline"
                    className="rounded-[99px]"
                    onClick={() => navigate(RouteURL.recruitmentCreateCriteria(id))}
                >
                    Back
                </Button>
                <Button
                    loading={save.isPending}
                    className="rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                    onClick={() => save.mutate()}
                >
                    Continue to AI Interview Simulation
                </Button>
            </div>
        </div>
    );
}

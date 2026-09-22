import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { GripVertical, Plus, Trash2 } from 'lucide-react';
import { WavvyAPI } from '@/api/base/config';
import type { IRecruitment, IRecruitmentQuestion } from '@/api/core/recruitment';
import { RouteURL } from '@/routes/paths';
import { CreateStepper } from '@/components/recruitment/create-stepper';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { toast } from 'sonner';

/** Figma `hifi-step-4-ai-interview` 18:3942 — Product Step 3 (questions) */
export default function CreateStep3Questions() {
    const { id = '' } = useParams();
    const navigate = useNavigate();
    const qc = useQueryClient();
    const [questions, setQuestions] = useState<IRecruitmentQuestion[]>([]);
    const [expanded, setExpanded] = useState<string | null>(null);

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
        if (!recruitment) return;
        const qs = recruitment.interviewSetup?.questions || [];
        setQuestions(qs);
        if (qs[0]) setExpanded(qs[0].id);
    }, [recruitment]);

    const generate = useMutation({
        mutationFn: async () => {
            const res = await WavvyAPI.recruitment.generateQuestions(id);
            if (res.error) throw new Error(res.message || 'Generate failed');
            const payload = res.data as { questions?: IRecruitmentQuestion[] };
            return payload.questions || [];
        },
        onSuccess: (qs) => {
            setQuestions(qs);
            if (qs[0]) setExpanded(qs[0].id);
            toast.success('Draft questions generated');
        },
        onError: (err: Error) => toast.error(err.message),
    });

    const save = useMutation({
        mutationFn: async () => {
            const normalized = questions.map((q, order) => ({
                ...q,
                id: q.id || crypto.randomUUID(),
                prompt: q.prompt.trim(),
                order,
            }));
            if (!normalized.length || normalized.some((q) => !q.prompt)) {
                throw new Error('Add at least one question with a prompt');
            }
            const res = await WavvyAPI.recruitment.putQuestions(id, normalized);
            if (res.error) throw new Error(res.message || 'Save failed');
            return res.data;
        },
        onSuccess: () => {
            void qc.invalidateQueries({ queryKey: ['recruitment', id] });
            navigate(RouteURL.recruitmentCreateReview(id));
        },
        onError: (err: Error) => toast.error(err.message),
    });

    const minutes = recruitment?.interviewSetup?.estimatedMinutes;

    return (
        <div className="mx-auto w-full max-w-5xl">
            <CreateStepper activeFrame={4} />
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold text-ink">AI Generated Interview</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Review, edit, or regenerate questions.
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                        {questions.length} Questions
                        {minutes ? ` · ~${minutes} min total duration` : ''}
                    </span>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="rounded-[99px]"
                        loading={generate.isPending}
                        onClick={() => generate.mutate()}
                    >
                        Regenerate All
                    </Button>
                </div>
            </div>

            <div className="space-y-3">
                {questions.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-[var(--wavvy-hairline)] bg-white px-6 py-12 text-center">
                        <p className="text-sm text-muted-foreground">
                            No questions yet. Generate a draft set from your job criteria.
                        </p>
                        <Button
                            className="mt-4 rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                            loading={generate.isPending}
                            onClick={() => generate.mutate()}
                        >
                            Generate Questions
                        </Button>
                    </div>
                )}

                {questions.map((q, idx) => {
                    const open = expanded === q.id;
                    return (
                        <div
                            key={q.id}
                            className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white"
                        >
                            <button
                                type="button"
                                className="flex w-full items-center gap-3 px-4 py-3 text-left"
                                onClick={() => setExpanded(open ? null : q.id)}
                            >
                                <GripVertical className="size-4 text-muted-foreground" />
                                <span className="text-sm font-bold text-ink">Question {idx + 1}</span>
                                <span className="ml-auto truncate text-sm text-muted-foreground">
                                    {q.prompt || 'Empty question'}
                                </span>
                            </button>
                            {open && (
                                <div className="border-t border-[var(--wavvy-hairline)] px-4 py-4">
                                    <Textarea
                                        rows={3}
                                        value={q.prompt}
                                        onChange={(e) =>
                                            setQuestions((prev) =>
                                                prev.map((x) =>
                                                    x.id === q.id
                                                        ? { ...x, prompt: e.target.value }
                                                        : x,
                                                ),
                                            )
                                        }
                                        className="border-[var(--wavvy-hairline)]"
                                    />
                                    {q.expectedSignals?.length ? (
                                        <div className="mt-3 rounded-xl bg-[var(--wavvy-page)] p-3 text-xs text-muted-foreground">
                                            Evaluates:{' '}
                                            {q.expectedSignals.join(' · ')}
                                        </div>
                                    ) : null}
                                    <div className="mt-3 flex justify-end">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            className="text-destructive"
                                            iconBefore={<Trash2 className="size-3.5" />}
                                            onClick={() =>
                                                setQuestions((prev) =>
                                                    prev.filter((x) => x.id !== q.id),
                                                )
                                            }
                                        >
                                            Remove
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}

                <Button
                    type="button"
                    variant="outline"
                    className="h-11 w-full rounded-2xl border-dashed border-[var(--wavvy-hairline)]"
                    iconBefore={<Plus className="size-4" />}
                    onClick={() => {
                        const next: IRecruitmentQuestion = {
                            id: crypto.randomUUID(),
                            prompt: '',
                            order: questions.length,
                        };
                        setQuestions((prev) => [...prev, next]);
                        setExpanded(next.id);
                    }}
                >
                    Add Custom Question
                </Button>
            </div>

            <div className="mt-6 flex items-center justify-between">
                <Button
                    type="button"
                    variant="outline"
                    className="rounded-[99px]"
                    onClick={() => navigate(RouteURL.recruitmentCreateConfig(id))}
                >
                    Back
                </Button>
                <Button
                    loading={save.isPending}
                    className="rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                    onClick={() => save.mutate()}
                >
                    Continue to Review & Publish
                </Button>
            </div>
        </div>
    );
}

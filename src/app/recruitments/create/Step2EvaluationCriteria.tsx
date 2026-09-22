import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2 } from 'lucide-react';
import { WavvyAPI } from '@/api/base/config';
import type { IRecruitment } from '@/api/core/recruitment';
import { RouteURL } from '@/routes/paths';
import { CreateStepper } from '@/components/recruitment/create-stepper';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { toast } from 'sonner';
import { cn } from '@/lib/cn';

type Criterion = {
    id: string;
    label: string;
    description?: string;
    weight?: number;
    mustHave: boolean;
};

/** Figma `hifi-step-2-evaluation-criteria` 18:3595 — Product Step 2 */
export default function CreateStep2() {
    const { id = '' } = useParams();
    const navigate = useNavigate();
    const qc = useQueryClient();
    const [criteria, setCriteria] = useState<Criterion[]>([]);
    const [mustHaves, setMustHaves] = useState<string[]>([]);
    const [newMustHave, setNewMustHave] = useState('');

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
        const jr = recruitment.jobRequirements || {};
        setCriteria(
            (jr.criteria || []).map((c, i) => ({
                id: c.id || `c-${i}`,
                label: c.label,
                description: c.description,
                weight: c.weight,
                mustHave: true,
            })),
        );
        setMustHaves(jr.mustHaves || []);
    }, [recruitment]);

    const save = useMutation({
        mutationFn: async () => {
            const res = await WavvyAPI.recruitment.putStep2(id, {
                criteria: criteria.map(({ id: cid, label, description, weight }) => ({
                    id: cid,
                    label,
                    description,
                    weight,
                })),
                mustHaves,
                niceToHaves: criteria.filter((c) => !c.mustHave).map((c) => c.label),
            });
            if (res.error) throw new Error(res.message || 'Save failed');
            return res.data;
        },
        onSuccess: () => {
            void qc.invalidateQueries({ queryKey: ['recruitment', id] });
            navigate(RouteURL.recruitmentCreateConfig(id));
        },
        onError: (err: Error) => toast.error(err.message),
    });

    return (
        <div className="mx-auto w-full max-w-5xl">
            <CreateStepper activeFrame={2} />
            <h1 className="text-2xl font-extrabold text-ink">Evaluation Criteria</h1>
            <p className="mt-1 mb-4 text-sm text-muted-foreground">
                Define the grading weights and requirements for AI resume and interview scoring.
            </p>
            <div className="mb-6 rounded-xl bg-[var(--wavvy-brand-tint)] px-4 py-3 text-sm text-[var(--wavvy-brand-deep)]">
                AI automatically extracted these standard rubrics from the Job Description. Customize as
                needed.
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-base font-bold text-ink">Technical Skills Setup</h2>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="rounded-[99px]"
                            iconBefore={<Plus className="size-3.5" />}
                            onClick={() =>
                                setCriteria((prev) => [
                                    ...prev,
                                    {
                                        id: crypto.randomUUID(),
                                        label: 'New criterion',
                                        weight: 20,
                                        mustHave: true,
                                    },
                                ])
                            }
                        >
                            Add Custom Skill
                        </Button>
                    </div>
                    <div className="space-y-3">
                        {criteria.length === 0 && (
                            <p className="text-sm text-muted-foreground">
                                No criteria yet. Add skills to evaluate candidates.
                            </p>
                        )}
                        {criteria.map((c, idx) => (
                            <div
                                key={c.id}
                                className="rounded-xl border border-[var(--wavvy-hairline)] p-3"
                            >
                                <div className="mb-2 flex items-start justify-between gap-2">
                                    <Input
                                        value={c.label}
                                        onChange={(e) =>
                                            setCriteria((prev) =>
                                                prev.map((x, i) =>
                                                    i === idx ? { ...x, label: e.target.value } : x,
                                                ),
                                            )
                                        }
                                        className="border-0 px-0 text-sm font-bold shadow-none focus-visible:ring-0"
                                    />
                                    <button
                                        type="button"
                                        className="text-muted-foreground hover:text-destructive"
                                        onClick={() =>
                                            setCriteria((prev) => prev.filter((_, i) => i !== idx))
                                        }
                                        aria-label="Remove criterion"
                                    >
                                        <Trash2 className="size-4" />
                                    </button>
                                </div>
                                <div className="flex gap-2">
                                    {(['must', 'nice'] as const).map((kind) => {
                                        const selected =
                                            kind === 'must' ? c.mustHave : !c.mustHave;
                                        return (
                                            <button
                                                key={kind}
                                                type="button"
                                                onClick={() =>
                                                    setCriteria((prev) =>
                                                        prev.map((x, i) =>
                                                            i === idx
                                                                ? { ...x, mustHave: kind === 'must' }
                                                                : x,
                                                        ),
                                                    )
                                                }
                                                className={cn(
                                                    'h-7 rounded-[99px] px-3 text-xs font-bold',
                                                    selected
                                                        ? 'bg-primary text-[var(--wavvy-ink)]'
                                                        : 'bg-[var(--wavvy-page)] text-muted-foreground',
                                                )}
                                            >
                                                {kind === 'must' ? 'Must Have' : 'Nice to Have'}
                                            </button>
                                        );
                                    })}
                                </div>
                                <div className="mt-3">
                                    <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                                        <span>Evaluation Weight</span>
                                        <span>{c.weight ?? 0}%</span>
                                    </div>
                                    <input
                                        type="range"
                                        min={0}
                                        max={100}
                                        value={c.weight ?? 0}
                                        onChange={(e) =>
                                            setCriteria((prev) =>
                                                prev.map((x, i) =>
                                                    i === idx
                                                        ? { ...x, weight: Number(e.target.value) }
                                                        : x,
                                                ),
                                            )
                                        }
                                        className="w-full accent-primary"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                        <h2 className="mb-3 text-base font-bold text-ink">Must-Have Filters</h2>
                        <ul className="mb-3 space-y-2">
                            {mustHaves.map((item, idx) => (
                                <li
                                    key={`${item}-${idx}`}
                                    className="flex items-center justify-between text-sm"
                                >
                                    <span>{item}</span>
                                    <button
                                        type="button"
                                        className="text-muted-foreground hover:text-destructive"
                                        onClick={() =>
                                            setMustHaves((prev) => prev.filter((_, i) => i !== idx))
                                        }
                                    >
                                        <Trash2 className="size-4" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <div className="flex gap-2">
                            <Input
                                value={newMustHave}
                                onChange={(e) => setNewMustHave(e.target.value)}
                                placeholder="Add must-have…"
                                className="border-[var(--wavvy-hairline)]"
                            />
                            <Button
                                type="button"
                                variant="outline"
                                className="rounded-[99px]"
                                onClick={() => {
                                    if (!newMustHave.trim()) return;
                                    setMustHaves((prev) => [...prev, newMustHave.trim()]);
                                    setNewMustHave('');
                                }}
                            >
                                Add
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
                <Button
                    type="button"
                    variant="outline"
                    className="rounded-[99px]"
                    onClick={() => navigate(RouteURL.recruitmentCreateJob(id))}
                >
                    Back
                </Button>
                <Button
                    loading={save.isPending}
                    className="rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                    onClick={() => save.mutate()}
                >
                    Continue to Interview Config
                </Button>
            </div>
        </div>
    );
}

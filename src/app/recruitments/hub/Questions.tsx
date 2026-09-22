import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { WavvyAPI } from '@/api/base/config';
import type { IRecruitment } from '@/api/core/recruitment';
import { HubHeader } from '@/components/recruitment/hub-header';
import { Button } from '@/components/ui/Button';
import { GripVertical } from 'lucide-react';

type QuestionsHub = {
    recruitmentId: string;
    status: string;
    questions: Array<{
        id: string;
        prompt: string;
        order: number;
        expectedSignals?: string[];
        traceabilityId: string;
    }>;
};

/** Figma `hifi-recruitment-questions` 18:2889 */
export default function HubQuestions() {
    const { id = '' } = useParams();

    const { data: recruitment } = useQuery({
        queryKey: ['recruitment', id],
        enabled: Boolean(id),
        queryFn: async () => {
            const res = await WavvyAPI.recruitment.get(id);
            if (res.error) throw new Error(res.message || 'Failed to load');
            return res.data as IRecruitment;
        },
    });

    const { data: hub, isLoading } = useQuery({
        queryKey: ['recruitment', id, 'questions'],
        enabled: Boolean(id),
        queryFn: async () => {
            const res = await WavvyAPI.recruitment.getQuestions(id);
            if (res.error) throw new Error(res.message || 'Failed to load');
            return res.data as QuestionsHub;
        },
    });

    const questions = hub?.questions ?? [];

    return (
        <div className="mx-auto w-full max-w-6xl">
            <HubHeader
                title={recruitment?.title || 'Recruitment'}
                status={recruitment?.status}
                active="questions"
            />

            <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-extrabold text-ink">Structured Interview Guide</h2>
                        <p className="mt-1 text-[13px] text-muted-foreground">
                            Asynchronous screening questions defined for this pipeline
                        </p>
                    </div>
                    <Button
                        className="rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                        iconBefore={<Plus className="size-4" />}
                        disabled={recruitment?.status === 'published'}
                        onClick={() => {
                            /* edit via create questions route for drafts */
                        }}
                    >
                        Add Question
                    </Button>
                </div>

                {isLoading ? (
                    <p className="text-sm text-muted-foreground">Loading questions…</p>
                ) : questions.length === 0 ? (
                    <p className="py-8 text-center text-sm text-muted-foreground">
                        No questions saved for this recruitment.
                    </p>
                ) : (
                    <ul className="space-y-2">
                        {questions
                            .slice()
                            .sort((a, b) => a.order - b.order)
                            .map((q, idx) => (
                                <li
                                    key={q.id}
                                    className="flex items-start gap-3 rounded-xl border border-[var(--wavvy-hairline)] px-3 py-3"
                                >
                                    <GripVertical className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                                    <span className="text-sm font-bold text-ink">Q{idx + 1}.</span>
                                    <span className="flex-1 text-sm text-ink">{q.prompt}</span>
                                </li>
                            ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

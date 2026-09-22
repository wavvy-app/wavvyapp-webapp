import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { WavvyAPI } from '@/api/base/config';
import type { IRecruitment } from '@/api/core/recruitment';
import { RouteURL } from '@/routes/paths';
import { CreateStepper } from '@/components/recruitment/create-stepper';
import { Button } from '@/components/ui/Button';
import { toast } from 'sonner';

/** Figma `hifi-step-5-review-publish` 18:4146 — Product Step 4 */
export default function CreateStep4Review() {
    const { id = '' } = useParams();
    const navigate = useNavigate();
    const qc = useQueryClient();

    const { data: recruitment, isLoading } = useQuery({
        queryKey: ['recruitment', id],
        enabled: Boolean(id),
        queryFn: async () => {
            const res = await WavvyAPI.recruitment.get(id);
            if (res.error) throw new Error(res.message || 'Failed to load');
            return res.data as IRecruitment;
        },
    });

    const publish = useMutation({
        mutationFn: async () => {
            const res = await WavvyAPI.recruitment.publish(id);
            if (res.error) throw new Error(res.message || (res.errors || []).join(', ') || 'Publish failed');
            return res.data;
        },
        onSuccess: () => {
            void qc.invalidateQueries({ queryKey: ['recruitment', id] });
            void qc.invalidateQueries({ queryKey: ['recruitments'] });
            navigate(RouteURL.recruitmentPublished(id));
        },
        onError: (err: Error) => toast.error(err.message),
    });

    if (isLoading || !recruitment) {
        return <p className="text-sm text-muted-foreground">Loading review…</p>;
    }

    const b = recruitment.basicInformation || {};
    const jr = recruitment.jobRequirements || {};
    const setup = recruitment.interviewSetup || { questions: [] };
    const questions = setup.questions || [];

    const cards = [
        {
            title: 'Role Summary',
            edit: RouteURL.recruitmentCreateJob(id),
            step: 1,
            rows: [
                ['Job Title', b.title || b.roleName || recruitment.title],
                ['Department', b.department || '—'],
                ['Seniority / Location', `${b.seniority || '—'} · ${b.location || '—'}`],
                ['Job Type', b.employmentType || '—'],
            ],
        },
        {
            title: 'Evaluation Criteria',
            edit: RouteURL.recruitmentCreateCriteria(id),
            step: 2,
            rows: [
                ['Technical Skills', String(jr.criteria?.length || 0)],
                ['Must-Haves', String(jr.mustHaves?.length || 0)],
                ['Nice-to-Haves', String(jr.niceToHaves?.length || 0)],
            ],
        },
        {
            title: 'Interview Setup',
            edit: RouteURL.recruitmentCreateConfig(id),
            step: 3,
            rows: [
                ['Duration', setup.estimatedMinutes ? `${setup.estimatedMinutes} Minutes` : '—'],
                ['Question Count', String(questions.length)],
                ['Interview Style', setup.mediaMode || '—'],
                ['Language', setup.language || 'en'],
            ],
        },
        {
            title: 'Questions List',
            edit: RouteURL.recruitmentCreateQuestions(id),
            step: 4,
            rows: questions.slice(0, 4).map((q, i) => [
                `Q${i + 1}`,
                q.prompt.slice(0, 72) + (q.prompt.length > 72 ? '…' : ''),
            ]),
        },
    ];

    return (
        <div className="mx-auto w-full max-w-5xl">
            <CreateStepper activeFrame={5} />
            <h1 className="text-2xl font-extrabold text-ink">Review and Publish</h1>
            <p className="mt-1 mb-6 text-sm text-muted-foreground">
                Confirm details and configure AI evaluation models.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
                {cards.map((card) => (
                    <div
                        key={card.title}
                        className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5"
                    >
                        <div className="mb-3 flex items-center justify-between">
                            <h2 className="text-base font-bold text-ink">{card.title}</h2>
                            <Link
                                to={card.edit}
                                className="text-xs font-bold text-[var(--wavvy-brand-deep)]"
                            >
                                Edit (Step {card.step})
                            </Link>
                        </div>
                        <dl className="space-y-2">
                            {card.rows.map(([k, v]) => (
                                <div key={k} className="flex justify-between gap-4 text-sm">
                                    <dt className="text-muted-foreground">{k}</dt>
                                    <dd className="max-w-[60%] text-right font-medium text-ink">{v}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                ))}
            </div>

            <div className="mt-6 flex items-center justify-between">
                <Button
                    type="button"
                    variant="outline"
                    className="rounded-[99px]"
                    onClick={() => navigate(RouteURL.recruitmentCreateQuestions(id))}
                >
                    Back
                </Button>
                <Button
                    loading={publish.isPending}
                    className="rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                    onClick={() => publish.mutate()}
                >
                    Publish Interview
                </Button>
            </div>
        </div>
    );
}

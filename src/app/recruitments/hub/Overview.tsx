import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { WavvyAPI } from '@/api/base/config';
import { HubHeader } from '@/components/recruitment/hub-header';

type OverviewData = {
    id: string;
    title: string;
    status: string;
    publishedAt: string | null;
    pipeline: {
        candidates: number;
        invited: number;
        completed: number;
        insightReady: number;
        note?: string;
    };
    nextActions: Array<{ key: string; label: string }>;
};

/** Figma `hifi-recruitment-overview-tab` 18:2378 */
export default function HubOverview() {
    const { id = '' } = useParams();

    const { data, isLoading } = useQuery({
        queryKey: ['recruitment', id, 'overview'],
        enabled: Boolean(id),
        queryFn: async () => {
            const res = await WavvyAPI.recruitment.getOverview(id);
            if (res.error) throw new Error(res.message || 'Failed to load');
            return res.data as OverviewData;
        },
    });

    if (isLoading || !data) {
        return <p className="text-sm text-muted-foreground">Loading overview…</p>;
    }

    const p = data.pipeline;

    return (
        <div className="mx-auto w-full max-w-6xl">
            <HubHeader title={data.title} status={data.status} active="overview" />

            <div className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                    ['Total Candidates', String(p.candidates)],
                    [
                        'Interviews Completed',
                        p.invited
                            ? `${p.completed} / ${Math.round((p.completed / Math.max(p.invited, 1)) * 100)}%`
                            : String(p.completed),
                    ],
                    ['Avg AI Match Score', '—'],
                    [
                        'Days Active',
                        data.publishedAt
                            ? String(
                                  Math.max(
                                      0,
                                      Math.floor(
                                          (Date.now() - new Date(data.publishedAt).getTime()) /
                                              86400000,
                                      ),
                                  ),
                              )
                            : '—',
                    ],
                ].map(([label, value]) => (
                    <div
                        key={label}
                        className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5"
                    >
                        <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                            {label}
                        </p>
                        <p className="mt-2 text-[28px] font-extrabold text-ink">{value}</p>
                    </div>
                ))}
            </div>

            {p.note && (
                <p className="mb-4 text-xs text-muted-foreground">{p.note}</p>
            )}

            <div className="grid gap-4 lg:grid-cols-3">
                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5 lg:col-span-2">
                    <h2 className="mb-4 text-base font-bold text-ink">Pipeline Funnel Breakdown</h2>
                    <div className="space-y-3">
                        {[
                            ['Invited', p.invited],
                            ['Completed', p.completed],
                            ['Insight Ready', p.insightReady],
                        ].map(([label, count]) => (
                            <div key={label}>
                                <div className="mb-1 flex justify-between text-sm">
                                    <span className="font-medium text-ink">{label}</span>
                                    <span className="text-muted-foreground">{count}</span>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-[var(--wavvy-page)]">
                                    <div
                                        className="h-full rounded-full bg-[var(--wavvy-brand-tint)]"
                                        style={{
                                            width: `${Math.min(100, Number(count) ? 100 : 0)}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                    <h2 className="mb-4 text-base font-bold text-ink">Next Actions</h2>
                    <ul className="space-y-3">
                        {data.nextActions.map((a) => (
                            <li key={a.key} className="flex items-start gap-2 text-sm text-ink">
                                <span className="mt-0.5 size-4 rounded border border-[var(--wavvy-hairline)]" />
                                {a.label}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

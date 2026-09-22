import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { WavvyAPI } from '@/api/base/config';
import type { IRecruitment } from '@/api/core/recruitment';
import { HubHeader } from '@/components/recruitment/hub-header';

type AnalyticsData = {
    id: string;
    status: string;
    metrics: {
        invitesSent: number;
        interviewsCompleted: number;
        completionRate: number | null;
        averageInsightScore: number | null;
    };
    empty?: boolean;
    note?: string;
};

/** Figma `hifi-recruitment-analytics-tab` 18:2545 — honest empty metrics from API */
export default function HubAnalytics() {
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

    const { data, isLoading } = useQuery({
        queryKey: ['recruitment', id, 'analytics'],
        enabled: Boolean(id),
        queryFn: async () => {
            const res = await WavvyAPI.recruitment.getAnalytics(id);
            if (res.error) throw new Error(res.message || 'Failed to load');
            return res.data as AnalyticsData;
        },
    });

    const m = data?.metrics;

    return (
        <div className="mx-auto w-full max-w-6xl">
            <HubHeader
                title={recruitment?.title || 'Recruitment'}
                status={recruitment?.status}
                active="analytics"
            />

            {isLoading || !m ? (
                <p className="text-sm text-muted-foreground">Loading analytics…</p>
            ) : (
                <>
                    <div className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {[
                            [
                                'Completion Rate',
                                m.completionRate == null ? '—' : `${Math.round(m.completionRate * 100)}%`,
                            ],
                            [
                                'Avg AI Match Score',
                                m.averageInsightScore == null ? '—' : `${m.averageInsightScore}%`,
                            ],
                            ['Avg Interview Duration', '—'],
                            [
                                'Drop-Off Rate',
                                m.invitesSent
                                    ? `${Math.round(
                                          ((m.invitesSent - m.interviewsCompleted) /
                                              Math.max(m.invitesSent, 1)) *
                                              100,
                                      )}%`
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
                    {data?.note && (
                        <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-6 text-sm text-muted-foreground">
                            {data.note}
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

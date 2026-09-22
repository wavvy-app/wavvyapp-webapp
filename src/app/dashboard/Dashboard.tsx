import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Briefcase, Plus } from 'lucide-react';
import { WavvyAPI } from '@/api/base/config';
import type { IRecruitmentListItem } from '@/api/core/recruitment';
import { RouteURL } from '@/routes/paths';
import useContextType from '@/context/useContextType';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/recruitment/status-badge';
import { TourOverlay } from '@/components/recruitment/tour-overlay';

function MetricCard({
    label,
    value,
    emptyHint,
}: {
    label: string;
    value: string;
    emptyHint?: boolean;
}) {
    return (
        <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {label}
            </p>
            <div className="mt-3 flex items-center justify-between gap-2">
                <p className="text-[28px] font-extrabold leading-none text-ink">{value}</p>
                {emptyHint ? (
                    <span className="rounded-[99px] bg-[var(--wavvy-page)] px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                        No data yet
                    </span>
                ) : null}
            </div>
        </div>
    );
}

/** Dashboard — populated (18:1578) or empty (18:5962) from list length. */
export default function Dashboard() {
    const navigate = useNavigate();
    const { userContext } = useContextType();
    const firstName = userContext?.user?.firstName || 'there';

    const { data, isLoading } = useQuery({
        queryKey: ['recruitments', 'dashboard'],
        queryFn: async () => {
            const res = await WavvyAPI.recruitment.list({ page: 1, limit: 10 });
            if (res.error) throw new Error(res.message || 'Failed to load');
            return {
                items: (res.data as IRecruitmentListItem[]) || [],
                total: res.total ?? 0,
            };
        },
    });

    const items = data?.items ?? [];
    const isEmpty = !isLoading && items.length === 0;

    const activeCount = useMemo(
        () => items.filter((r) => r.status === 'published').length,
        [items],
    );

    if (isEmpty) {
        return (
            <div className="mx-auto w-full max-w-[1136px]">
                <TourOverlay />
                <div className="mb-6">
                    <h1 className="text-[26px] font-extrabold leading-tight text-ink">Dashboard</h1>
                    <p className="mt-1 text-sm text-muted-foreground">Welcome back, {firstName}</p>
                </div>

                <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <MetricCard label="Active Recruitments" value="—" emptyHint />
                    <MetricCard label="Candidates This Week" value="—" emptyHint />
                    <MetricCard label="Interviews Today" value="—" emptyHint />
                    <MetricCard label="Avg Match Score" value="—" emptyHint />
                </div>

                <div className="mb-6 flex flex-col items-center rounded-2xl border border-[var(--wavvy-hairline)] bg-white px-8 py-16 text-center">
                    <div className="mb-5 flex size-[120px] items-center justify-center rounded-full bg-[var(--wavvy-page)]">
                        <Briefcase className="size-12 text-[var(--wavvy-brand-deep)]" strokeWidth={1.5} />
                    </div>
                    <h2 className="text-[22px] font-extrabold text-ink">Welcome to Wavvy</h2>
                    <p className="mt-2 max-w-[427px] text-sm text-muted-foreground">
                        Create your first recruitment to start screening candidates with AI.
                    </p>
                    <Button
                        className="mt-6 h-[43px] rounded-[99px] px-6 text-sm font-bold text-[var(--wavvy-ink)]"
                        iconBefore={<Plus className="size-[14px]" />}
                        onClick={() => navigate(RouteURL.recruitmentNew)}
                    >
                        Create your first recruitment
                    </Button>
                    {/* Figma copy on 18:5962 — no ATS import flow in MLP (CONFLICT). */}
                    <p className="mt-3 text-[13px] font-normal text-[var(--wavvy-brand-deep)]">
                        or import from an ATS
                    </p>
                </div>

                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-6">
                    <h3 className="mb-5 text-base font-extrabold text-ink">How it works</h3>
                    <div className="grid gap-6 md:grid-cols-3">
                        {[
                            {
                                n: '1',
                                title: 'Paste a job description',
                                body: 'AI extracts criteria and automatically generates a tailored, structured video interview.',
                            },
                            {
                                n: '2',
                                title: 'Share the interview link',
                                body: 'Candidates complete the structured, asynchronous video check anytime from their browser.',
                            },
                            {
                                n: '3',
                                title: 'Review AI-analysed responses',
                                body: 'Wavvy grades soft/tech skills, transcripts, and presents comparison insights instantly.',
                            },
                        ].map((step) => (
                            <div key={step.n} className="flex gap-3">
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--wavvy-brand-tint)] text-xs font-extrabold text-[var(--wavvy-brand-deep)]">
                                    {step.n}
                                </span>
                                <div>
                                    <p className="text-sm font-bold text-ink">{step.title}</p>
                                    <p className="mt-1 text-xs leading-[17px] text-muted-foreground">
                                        {step.body}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto w-full max-w-[1136px]">
            <TourOverlay />
            <div className="mb-6">
                <h1 className="text-[26px] font-extrabold leading-tight text-ink">
                    Welcome back, {firstName}
                </h1>
            </div>

            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard label="Total Active Jobs" value={String(activeCount || '—')} />
                <MetricCard label="Awaiting Review" value="—" emptyHint />
                <MetricCard label="Interviews in Progress" value="—" emptyHint />
                <MetricCard label="Completion Rate" value="—" emptyHint />
            </div>

            <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white">
                <div className="flex items-center justify-between border-b border-[var(--wavvy-hairline)] px-5 py-4">
                    <h2 className="text-base font-bold text-ink">Active Recruitments</h2>
                    <Button asChild variant="outline" size="sm" className="rounded-[99px]">
                        <Link to={RouteURL.recruitments}>View all</Link>
                    </Button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-[var(--wavvy-hairline)] text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                                <th className="px-5 py-3">Job Title</th>
                                <th className="px-5 py-3">Status</th>
                                <th className="px-5 py-3">Candidates</th>
                                <th className="px-5 py-3">Completion</th>
                                <th className="px-5 py-3">Avg Match</th>
                                <th className="px-5 py-3">Updated</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((row) => (
                                <tr
                                    key={row.id}
                                    className="cursor-pointer border-b border-[var(--wavvy-hairline)] last:border-0 hover:bg-[var(--wavvy-page)]"
                                    onClick={() =>
                                        navigate(
                                            row.status === 'draft'
                                                ? RouteURL.recruitmentCreateJob(row.id)
                                                : RouteURL.recruitmentOverview(row.id),
                                        )
                                    }
                                >
                                    <td className="px-5 py-4 font-bold text-ink">{row.title}</td>
                                    <td className="px-5 py-4">
                                        <StatusBadge status={row.status} />
                                    </td>
                                    <td className="px-5 py-4 text-muted-foreground">—</td>
                                    <td className="px-5 py-4 text-muted-foreground">—</td>
                                    <td className="px-5 py-4 text-muted-foreground">—</td>
                                    <td className="px-5 py-4 text-muted-foreground">
                                        {row.updatedAt
                                            ? new Date(row.updatedAt).toLocaleDateString()
                                            : '—'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

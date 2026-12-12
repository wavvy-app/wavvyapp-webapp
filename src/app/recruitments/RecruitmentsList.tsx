import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Plus, Search } from 'lucide-react';
import { WavvyAPI } from '@/api/base/config';
import type { IRecruitmentListItem } from '@/api/core/recruitment';
import { RouteURL } from '@/routes/paths';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { StatusBadge } from '@/components/recruitment/status-badge';
import { cn } from '@/lib/cn';

type FilterKey = 'all' | 'published' | 'draft' | 'paused' | 'closed';

/** Recruitments list — Figma `hifi-recruitments-list` 18:1811 */
export default function RecruitmentsList() {
    const navigate = useNavigate();
    const [filter, setFilter] = useState<FilterKey>('all');
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);

    const { data, isLoading } = useQuery({
        queryKey: ['recruitments', 'list', filter, page],
        queryFn: async () => {
            const apiStatus =
                filter === 'all'
                    ? undefined
                    : filter === 'published'
                      ? 'published'
                      : filter === 'draft'
                        ? 'draft'
                        : undefined;
            const res = await WavvyAPI.recruitment.list({
                page,
                limit: 20,
                status: apiStatus,
            });
            if (res.error) throw new Error(res.message || 'Failed to load');
            return {
                items: (res.data as IRecruitmentListItem[]) || [],
                total: res.total ?? 0,
                count: res.count ?? 0,
            };
        },
    });

    const items = useMemo(() => {
        let rows = data?.items ?? [];
        if (filter === 'paused') {
            rows = rows.filter((r) => (r.status as string) === 'paused');
        } else if (filter === 'closed') {
            rows = rows.filter(
                (r) => (r.status as string) === 'closed' || (r.status as string) === 'archived',
            );
        }
        if (!search.trim()) return rows;
        const q = search.toLowerCase();
        return rows.filter((r) => r.title.toLowerCase().includes(q));
    }, [data?.items, search, filter]);

    const total = data?.total ?? 0;
    const counts = useMemo(() => {
        // Honest counts from API total only where status filter is supported.
        return {
            all: total,
            published: filter === 'published' ? total : undefined,
            draft: filter === 'draft' ? total : undefined,
        };
    }, [total, filter]);

    const tabs: Array<{ key: FilterKey; label: string; count?: number }> = [
        { key: 'all', label: 'All', count: counts.all },
        { key: 'published', label: 'Active', count: counts.published },
        { key: 'draft', label: 'Draft', count: counts.draft },
        { key: 'paused', label: 'Paused' },
        { key: 'closed', label: 'Closed' },
    ];

    return (
        <div className="mx-auto w-full max-w-[1136px]">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-[26px] font-extrabold text-ink">Recruitments</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage and monitor active recruitment pipelines
                    </p>
                </div>
                <Button
                    className="h-[43px] rounded-xl px-4 text-sm font-bold text-[var(--wavvy-ink)]"
                    iconBefore={<Plus className="size-[18px]" />}
                    onClick={() => navigate(RouteURL.recruitmentNew)}
                >
                    Create Recruitment
                </Button>
            </div>

            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.key}
                            type="button"
                            onClick={() => {
                                setFilter(tab.key);
                                setPage(1);
                            }}
                            className={cn(
                                'h-[34px] rounded-[99px] px-3.5 text-[13px] transition-colors',
                                filter === tab.key
                                    ? 'bg-[var(--wavvy-brand-tint)] font-bold text-ink'
                                    : 'border border-[var(--wavvy-hairline)] bg-white font-medium text-ink',
                            )}
                        >
                            {tab.label}
                            {tab.count !== undefined ? ` ${tab.count}` : ''}
                        </button>
                    ))}
                </div>
                <div className="relative w-full max-w-[187px]">
                    <Search className="pointer-events-none absolute top-1/2 left-3 size-[14px] -translate-y-1/2 text-muted-foreground" />
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search recruitments..."
                        className="h-[34px] rounded-lg border-[var(--wavvy-hairline)] bg-white pl-8 text-[13px]"
                    />
                </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--wavvy-hairline)] bg-white">
                {isLoading ? (
                    <p className="p-8 text-sm text-muted-foreground">Loading recruitments…</p>
                ) : items.length === 0 ? (
                    <div className="flex flex-col items-center px-8 py-16 text-center">
                        <p className="text-base font-bold text-ink">No recruitments yet</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Create a recruitment to start screening candidates.
                        </p>
                        <Button
                            className="mt-5 h-[43px] rounded-xl font-bold text-[var(--wavvy-ink)]"
                            iconBefore={<Plus className="size-4" />}
                            onClick={() => navigate(RouteURL.recruitmentNew)}
                        >
                            Create Recruitment
                        </Button>
                    </div>
                ) : (
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-[var(--wavvy-hairline)] text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                                <th className="px-5 py-3">Job Title</th>
                                <th className="px-5 py-3">Status</th>
                                <th className="px-5 py-3">Candidates (Inv/Comp)</th>
                                <th className="px-5 py-3">Completion Rate</th>
                                <th className="px-5 py-3">Top AI Match</th>
                                <th className="px-5 py-3">Created Date</th>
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
                                    <td className="px-5 py-4 text-muted-foreground">— / —</td>
                                    <td className="px-5 py-4 text-muted-foreground">—</td>
                                    <td className="px-5 py-4 text-muted-foreground">—</td>
                                    <td className="px-5 py-4 text-muted-foreground">
                                        {row.createdAt
                                            ? new Date(row.createdAt).toLocaleDateString(undefined, {
                                                  month: 'short',
                                                  day: 'numeric',
                                                  year: 'numeric',
                                              })
                                            : '—'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
                {total > 0 && (
                    <div className="flex items-center justify-between border-t border-[var(--wavvy-hairline)] px-5 py-3 text-sm text-muted-foreground">
                        <span>
                            Showing {items.length} of {total} recruitments
                        </span>
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                className="rounded-[99px]"
                                disabled={page <= 1}
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                            >
                                Previous
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                className="rounded-[99px]"
                                disabled={items.length < 20}
                                onClick={() => setPage((p) => p + 1)}
                            >
                                Next
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

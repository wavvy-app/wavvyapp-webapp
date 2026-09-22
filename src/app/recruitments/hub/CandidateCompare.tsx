import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { WavvyAPI } from '@/api/base/config';
import type { IRecruitment } from '@/api/core/recruitment';
import { Button } from '@/components/ui/Button';
import { RouteURL } from '@/routes/paths';

type CompareCandidate = {
    id: string;
    email: string;
    firstName?: string;
    lastName?: string;
    status: string;
    matchScore?: number | null;
    summary?: string | null;
    reasoning?: { strengths?: string[]; improvements?: string[] } | null;
    insightStatus?: string;
};

function nameOf(c: CompareCandidate) {
    const n = `${c.firstName ?? ''} ${c.lastName ?? ''}`.trim();
    return n || c.email;
}

function initials(c: CompareCandidate) {
    const n = nameOf(c);
    return n
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() || '')
        .join('');
}

/** Figma `hifi-candidate-comparison` 18:3218 — no AI winner. */
export default function CandidateComparePage() {
    const { id = '' } = useParams();
    const [params] = useSearchParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const ids = (params.get('ids') || '').split(',').map((s) => s.trim()).filter(Boolean);

    const { data: recruitment } = useQuery({
        queryKey: ['recruitment', id],
        enabled: Boolean(id),
        queryFn: async () => {
            const res = await WavvyAPI.recruitment.get(id);
            if (res.error) throw new Error(res.message || 'Failed');
            return res.data as IRecruitment;
        },
    });

    const { data, isLoading, error } = useQuery({
        queryKey: ['compare', id, ids.join(',')],
        enabled: Boolean(id) && ids.length >= 2,
        queryFn: async () => {
            const res = await WavvyAPI.candidate.compare(id, ids);
            if (res.error) throw new Error(res.message || 'Failed');
            return res.data as {
                recruitmentId: string;
                candidates: CompareCandidate[];
                winnerId: null;
                aiWinnerForbidden: true;
            };
        },
    });

    const statusMutation = useMutation({
        mutationFn: async ({
            candidateId,
            status,
        }: {
            candidateId: string;
            status: 'shortlisted' | 'rejected';
        }) => {
            const res = await WavvyAPI.candidate.updateStatus(candidateId, status);
            if (res.error) throw new Error(res.message || 'Failed');
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['compare', id] });
            toast.success('Updated');
        },
        onError: (e: Error) => toast.error(e.message),
    });

    const title = recruitment?.title || 'Recruitment';
    const candidates = data?.candidates || [];

    return (
        <div className="mx-auto w-full max-w-6xl">
            <p className="mb-2 text-[13px] text-muted-foreground">
                Recruitments &gt; {title} &gt; Compare Candidates
            </p>
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-[28px] font-extrabold text-ink">
                        Comparing {candidates.length || ids.length} Candidates
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        AI-assisted side-by-side screening comparison for {title} role
                    </p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <Button
                        variant="outline"
                        className="rounded-[99px] font-bold"
                        onClick={() => navigate(RouteURL.recruitmentCandidates(id))}
                    >
                        Back to Candidates
                    </Button>
                    <Button
                        variant="outline"
                        className="rounded-[99px] font-bold"
                        onClick={() => toast.message('Export is not available yet')}
                    >
                        Export Comparison
                    </Button>
                </div>
            </div>

            {ids.length < 2 ? (
                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-8 text-center text-sm text-muted-foreground">
                    Select at least two candidates to compare.
                </div>
            ) : isLoading ? (
                <p className="text-sm text-muted-foreground">Loading comparison…</p>
            ) : error ? (
                <p className="text-sm text-red-700">{(error as Error).message}</p>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {candidates.map((c) => (
                        <article
                            key={c.id}
                            className="flex flex-col rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5"
                        >
                            <div className="mb-3 flex items-center gap-3">
                                <div className="flex size-10 items-center justify-center rounded-full bg-[var(--wavvy-brand-tint)] text-sm font-medium text-[var(--wavvy-brand-deep)]">
                                    {initials(c)}
                                </div>
                                <div>
                                    <p className="text-[15px] font-bold text-ink">{nameOf(c)}</p>
                                    <p className="text-[11px] text-muted-foreground">{c.email}</p>
                                </div>
                            </div>
                            {c.matchScore != null ? (
                                <p className="mb-3 text-xs font-extrabold text-[var(--wavvy-brand-deep)]">
                                    {Math.round(c.matchScore)}% Match
                                </p>
                            ) : (
                                <p className="mb-3 text-xs text-muted-foreground">
                                    {c.insightStatus === 'pending' || c.insightStatus === 'running'
                                        ? 'Analysis pending'
                                        : 'No match score'}
                                </p>
                            )}
                            <p className="mb-1 text-[11px] font-extrabold uppercase tracking-wide text-ink">
                                AI Evaluation Summary
                            </p>
                            <p className="mb-4 text-[13px] text-muted-foreground">
                                {c.summary || 'Summary unavailable until insight succeeds.'}
                            </p>
                            <p className="mb-1 text-[11px] font-extrabold text-ink">Strengths</p>
                            <ul className="mb-3 space-y-1">
                                {(c.reasoning?.strengths || ['—']).slice(0, 3).map((s) => (
                                    <li key={s} className="flex gap-1 text-xs text-muted-foreground">
                                        <span className="font-bold">[+]</span>
                                        {s}
                                    </li>
                                ))}
                            </ul>
                            <p className="mb-1 text-[11px] font-extrabold text-ink">Areas to Improve</p>
                            <ul className="mb-4 space-y-1">
                                {(c.reasoning?.improvements || ['—']).slice(0, 2).map((s) => (
                                    <li key={s} className="flex gap-1 text-xs text-muted-foreground">
                                        <span className="font-bold">[-]</span>
                                        {s}
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-auto flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="flex-1 rounded-[99px] text-xs font-bold"
                                    onClick={() =>
                                        statusMutation.mutate({
                                            candidateId: c.id,
                                            status: 'rejected',
                                        })
                                    }
                                >
                                    Reject
                                </Button>
                                <Button
                                    size="sm"
                                    className="flex-1 rounded-[99px] text-xs font-bold text-[var(--wavvy-ink)]"
                                    onClick={() =>
                                        statusMutation.mutate({
                                            candidateId: c.id,
                                            status: 'shortlisted',
                                        })
                                    }
                                >
                                    Shortlist
                                </Button>
                            </div>
                            <Link
                                to={RouteURL.recruitmentCandidate(id, c.id)}
                                className="mt-3 text-center text-xs font-bold text-[var(--wavvy-brand-deep)]"
                            >
                                Open profile
                            </Link>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}

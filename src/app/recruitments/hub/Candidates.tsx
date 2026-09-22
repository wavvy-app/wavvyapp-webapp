import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { toast } from 'sonner';
import { WavvyAPI } from '@/api/base/config';
import type { ICandidateListItem } from '@/api/core/candidate';
import type { IInvitationListItem } from '@/api/core/invitation';
import type { IRecruitment } from '@/api/core/recruitment';
import { HubHeader } from '@/components/recruitment/hub-header';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { RouteURL } from '@/routes/paths';
import { cn } from '@/lib/cn';

function displayName(c: ICandidateListItem) {
    const name = `${c.firstName ?? ''} ${c.lastName ?? ''}`.trim();
    return name || c.email;
}

function inviteLink(recruitmentId: string, token?: string) {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    if (token) return `${origin}/i/${token}`;
    return `${origin}/recruitments/${recruitmentId}`;
}

/** Figma `hifi-recruitment-overview-candidates` 18:2194 + empty `18:6079`. */
export default function HubCandidates() {
    const { id = '' } = useParams();
    const navigate = useNavigate();
    const [q, setQ] = useState('');
    const [selected, setSelected] = useState<string[]>([]);

    const { data: recruitment } = useQuery({
        queryKey: ['recruitment', id],
        enabled: Boolean(id),
        queryFn: async () => {
            const res = await WavvyAPI.recruitment.get(id);
            if (res.error) throw new Error(res.message || 'Failed to load');
            return res.data as IRecruitment;
        },
    });

    const { data: listData, isLoading } = useQuery({
        queryKey: ['candidates', id, q],
        enabled: Boolean(id),
        queryFn: async () => {
            const res = await WavvyAPI.candidate.list(id, { page: 1, limit: 50, q: q || undefined });
            if (res.error) throw new Error(res.message || 'Failed to load candidates');
            return {
                items: (res.data as ICandidateListItem[]) || [],
                total: res.total ?? 0,
            };
        },
    });

    const { data: invitations } = useQuery({
        queryKey: ['invitations', id],
        enabled: Boolean(id),
        queryFn: async () => {
            const res = await WavvyAPI.invitation.listByResource(id);
            if (res.error) return [] as IInvitationListItem[];
            return (res.data as IInvitationListItem[]) || [];
        },
    });

    const items = listData?.items ?? [];
    const total = listData?.total ?? 0;
    const isEmpty = !isLoading && total === 0;
    const title = recruitment?.title || 'Recruitment';
    const firstInviteToken = invitations?.[0]?.inviteToken;

    const copyLink = async () => {
        const link = inviteLink(id, firstInviteToken);
        try {
            await navigator.clipboard.writeText(link);
            toast.success('Interview link copied');
        } catch {
            toast.error('Could not copy link');
        }
    };

    const resendInvitations = async () => {
        if (!invitations?.length) {
            toast.message('No invitations to resend yet');
            return;
        }
        // Resend-only email: recreate invite for same emails (honest MLP path).
        let okCount = 0;
        for (const inv of invitations) {
            if (inv.inviteStatus === 'revoked') continue;
            const res = await WavvyAPI.invitation.create({
                resourceId: id,
                inviteeEmail: inv.inviteeEmail,
            });
            if (!res.error) okCount += 1;
        }
        toast.success(okCount ? `Resent ${okCount} invitation(s)` : 'Nothing to resend');
    };

    const toggle = (candidateId: string) => {
        setSelected((prev) =>
            prev.includes(candidateId)
                ? prev.filter((x) => x !== candidateId)
                : [...prev, candidateId],
        );
    };

    const compareEnabled = selected.length >= 2;

    const statusChip = useMemo(
        () => (
            <span className="rounded-[99px] bg-[var(--wavvy-brand-tint)] px-2.5 py-1 text-xs font-bold text-[var(--wavvy-brand-deep)]">
                {total} Candidate{total === 1 ? '' : 's'}
            </span>
        ),
        [total],
    );

    return (
        <div className="mx-auto w-full max-w-6xl">
            <HubHeader
                title={title}
                status={recruitment?.status}
                active="candidates"
                showInterviewTab={isEmpty}
                badges={isEmpty ? undefined : statusChip}
                banner={
                    isEmpty && recruitment?.status === 'published' ? (
                        <div className="mb-4 rounded-[99px] bg-[var(--wavvy-brand-tint)] px-4 py-2 text-[13px] font-bold text-[var(--wavvy-brand-deep)]">
                            Interview link is active - Candidates can complete it anytime
                        </div>
                    ) : null
                }
                actions={
                    isEmpty ? undefined : (
                        <Button
                            className="rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                            disabled={!compareEnabled}
                            onClick={() =>
                                navigate(
                                    `${RouteURL.recruitmentCompare(id)}?ids=${selected.join(',')}`,
                                )
                            }
                        >
                            Compare Selected
                        </Button>
                    )
                }
            />

            <div className="mb-4 flex flex-wrap gap-3">
                <div className="relative min-w-[240px] flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder="Search candidates..."
                        className="h-9 rounded-[99px] border-[var(--wavvy-hairline)] bg-white pl-9"
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                    />
                </div>
                {isEmpty ? (
                    <Button variant="outline" className="rounded-[99px] text-[13px] font-semibold">
                        Filter
                    </Button>
                ) : null}
            </div>

            {isEmpty ? (
                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white px-8 py-16 text-center">
                    <p className="text-xl font-extrabold text-ink">No candidates yet</p>
                    <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                        Share the interview link — candidates appear here once they complete the AI
                        interview.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        <Button
                            className="rounded-[99px] font-extrabold text-[var(--wavvy-ink)]"
                            onClick={() => void copyLink()}
                        >
                            Copy interview link
                        </Button>
                        <button
                            type="button"
                            className="text-[13px] font-normal text-muted-foreground underline-offset-2 hover:underline"
                            onClick={() => void resendInvitations()}
                        >
                            Resend invitations
                        </button>
                    </div>
                </div>
            ) : (
                <div className="overflow-hidden rounded-2xl border border-[var(--wavvy-hairline)] bg-white">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-[var(--wavvy-hairline)] bg-[var(--wavvy-page)] text-[12px] font-semibold text-muted-foreground">
                            <tr>
                                <th className="w-10 px-4 py-3" />
                                <th className="px-4 py-3">Candidate</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">AI Match</th>
                                <th className="px-4 py-3 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((c) => (
                                <tr
                                    key={c.id}
                                    className="border-b border-[var(--wavvy-hairline)] last:border-0"
                                >
                                    <td className="px-4 py-3">
                                        <input
                                            type="checkbox"
                                            checked={selected.includes(c.id)}
                                            onChange={() => toggle(c.id)}
                                            aria-label={`Select ${displayName(c)}`}
                                        />
                                    </td>
                                    <td className="px-4 py-3">
                                        <p className="font-bold text-ink">{displayName(c)}</p>
                                        <p className="text-xs text-muted-foreground">{c.email}</p>
                                    </td>
                                    <td className="px-4 py-3 capitalize text-muted-foreground">
                                        {String(c.status).replace(/_/g, ' ')}
                                    </td>
                                    <td className="px-4 py-3">
                                        {c.matchScore != null ? (
                                            <span className="font-bold text-[var(--wavvy-brand-deep)]">
                                                {Math.round(c.matchScore)}%
                                            </span>
                                        ) : (
                                            <span className="text-xs text-muted-foreground">
                                                {c.insightStatus === 'pending' ||
                                                c.insightStatus === 'running'
                                                    ? 'Analysing…'
                                                    : '—'}
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <Link
                                            to={RouteURL.recruitmentCandidate(id, c.id)}
                                            className={cn(
                                                'text-[13px] font-bold text-[var(--wavvy-brand-deep)] hover:underline',
                                            )}
                                        >
                                            View Profile
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { WavvyAPI } from '@/api/base/config';
import type { ICandidateProfile } from '@/api/core/candidate';
import type { IRecruitment } from '@/api/core/recruitment';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { RouteURL } from '@/routes/paths';
import { cn } from '@/lib/cn';

type TabKey = 'summary' | 'analysis' | 'recording' | 'transcript' | 'resume' | 'notes';

function fullName(profile?: ICandidateProfile) {
    if (!profile) return 'Candidate';
    const n = `${profile.blocks.identity.firstName ?? ''} ${profile.blocks.identity.lastName ?? ''}`.trim();
    return n || profile.blocks.identity.email;
}

function isInsightPending(status?: string) {
    return !status || status === 'pending' || status === 'running';
}

/** Figma `hifi-candidate-profile` 18:3035 + pending twin `18:6184`. */
export default function CandidateProfilePage() {
    const { id = '', candidateId = '' } = useParams();
    const queryClient = useQueryClient();
    const [tab, setTab] = useState<TabKey>('summary');
    const [noteDraft, setNoteDraft] = useState('');
    const [showNote, setShowNote] = useState(false);

    const { data: recruitment } = useQuery({
        queryKey: ['recruitment', id],
        enabled: Boolean(id),
        queryFn: async () => {
            const res = await WavvyAPI.recruitment.get(id);
            if (res.error) throw new Error(res.message || 'Failed');
            return res.data as IRecruitment;
        },
    });

    const { data: profile, isLoading } = useQuery({
        queryKey: ['candidate', candidateId],
        enabled: Boolean(candidateId),
        refetchInterval: (q) => {
            const p = q.state.data as ICandidateProfile | undefined;
            return isInsightPending(p?.blocks.score.insightStatus) ? 4000 : false;
        },
        queryFn: async () => {
            const res = await WavvyAPI.candidate.get(candidateId);
            if (res.error) throw new Error(res.message || 'Failed');
            return res.data as ICandidateProfile;
        },
    });

    useEffect(() => {
        if (profile?.notes != null) setNoteDraft(profile.notes);
    }, [profile?.notes]);

    const statusMutation = useMutation({
        mutationFn: async (status: 'shortlisted' | 'rejected') => {
            const res = await WavvyAPI.candidate.updateStatus(candidateId, status);
            if (res.error) throw new Error(res.message || 'Failed');
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['candidate', candidateId] });
            toast.success('Candidate status updated');
        },
        onError: (e: Error) => toast.error(e.message),
    });

    const notesMutation = useMutation({
        mutationFn: async () => {
            const res = await WavvyAPI.candidate.updateNotes(candidateId, noteDraft);
            if (res.error) throw new Error(res.message || 'Failed');
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['candidate', candidateId] });
            toast.success('Note saved');
            setShowNote(false);
        },
        onError: (e: Error) => toast.error(e.message),
    });

    const downloadPdf = async () => {
        const res = await WavvyAPI.candidate.getMedia(candidateId, 'resume');
        if (res.error || !(res.data as { url?: string })?.url) {
            toast.message('Resume not available yet');
            return;
        }
        window.open((res.data as { url: string }).url, '_blank');
    };

    const pending = isInsightPending(profile?.blocks.score.insightStatus);
    const name = fullName(profile);
    const roleTitle = recruitment?.title || 'Recruitment';
    const score = profile?.blocks.score.score;
    const reasoning = profile?.blocks.reasoning.reasoning;
    const strengths = reasoning?.strengths || [];
    const improvements = reasoning?.improvements || [];

    const tabs: Array<{ key: TabKey; label: string }> = useMemo(
        () => [
            { key: 'summary', label: 'Summary' },
            { key: 'analysis', label: 'AI Analysis' },
            { key: 'recording', label: 'Recording' },
            { key: 'transcript', label: 'Transcript' },
            { key: 'resume', label: 'Resume' },
            { key: 'notes', label: 'Notes' },
        ],
        [],
    );

    if (isLoading || !profile) {
        return (
            <div className="mx-auto w-full max-w-6xl py-16 text-center text-sm text-muted-foreground">
                Loading candidate…
            </div>
        );
    }

    return (
        <div className="mx-auto w-full max-w-6xl">
            <p className="mb-2 text-xs text-muted-foreground">
                <Link to={RouteURL.recruitments} className="hover:text-ink">
                    Recruitments
                </Link>
                <span className="mx-1.5">&gt;</span>
                <Link to={RouteURL.recruitmentCandidates(id)} className="hover:text-ink">
                    {roleTitle}
                </Link>
                <span className="mx-1.5">&gt;</span>
                <span className="font-semibold text-ink">{name}</span>
            </p>

            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <div className="flex flex-wrap items-center gap-3">
                        <h1 className="text-[32px] font-extrabold leading-tight text-ink">
                            {pending ? `${name} • ${roleTitle}` : name}
                        </h1>
                        {!pending ? (
                            <span className="rounded-[99px] bg-[var(--wavvy-brand-tint)] px-2.5 py-1 text-[11px] font-bold text-[var(--wavvy-brand-deep)]">
                                {String(profile.blocks.identity.status).replace(/_/g, ' ')}
                            </span>
                        ) : null}
                    </div>
                    {!pending ? (
                        <p className="mt-1 text-sm text-muted-foreground">
                            {roleTitle} Application • {profile.blocks.identity.email}
                        </p>
                    ) : null}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    {score != null ? (
                        <span className="rounded-[99px] bg-[#ecfdf3] px-3 py-1.5 text-base font-extrabold text-[var(--wavvy-brand-deep)]">
                            {Math.round(score)}% TOP MATCH
                        </span>
                    ) : null}
                    <Button
                        className="rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                        disabled={!profile.humanActions.shortlistAllowed}
                        onClick={() => statusMutation.mutate('shortlisted')}
                    >
                        Shortlist Candidate
                    </Button>
                    <Button
                        variant="outline"
                        className="rounded-[99px] font-bold"
                        disabled={!profile.humanActions.rejectAllowed}
                        onClick={() => statusMutation.mutate('rejected')}
                    >
                        Reject
                    </Button>
                    <Button
                        variant="outline"
                        className="rounded-[99px] font-bold"
                        onClick={() => {
                            setShowNote(true);
                            setTab('notes');
                        }}
                    >
                        Add Note
                    </Button>
                </div>
            </div>

            {pending ? (
                <div className="mb-4 flex gap-1 border-b border-[var(--wavvy-hairline)]">
                    {tabs.map((t) => (
                        <button
                            key={t.key}
                            type="button"
                            onClick={() => setTab(t.key)}
                            className={cn(
                                'relative px-4 py-2.5 text-sm',
                                tab === t.key
                                    ? 'font-bold text-[var(--wavvy-brand-deep)]'
                                    : 'font-medium text-muted-foreground',
                            )}
                        >
                            {t.label}
                            {tab === t.key ? (
                                <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-[var(--wavvy-brand-deep)]" />
                            ) : null}
                        </button>
                    ))}
                </div>
            ) : null}

            {pending ? (
                <div className="grid gap-4 lg:grid-cols-2">
                    <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-6">
                        <h2 className="text-base font-bold text-ink">Candidate Overview</h2>
                        <p className="mt-2 text-sm text-muted-foreground">
                            {profile.blocks.identity.email}
                        </p>
                        <p className="mt-4 text-sm text-muted-foreground">
                            Interview status:{' '}
                            {profile.blocks.interview.sessionStatus || 'submitted'}
                        </p>
                    </div>
                    <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-6">
                        <h2 className="text-base font-bold text-ink">Interview Recording</h2>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Recording playback appears when media is ready.
                        </p>
                    </div>
                    <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-6">
                        <h2 className="text-base font-bold text-ink">Interactive Transcript</h2>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Transcript is pending analysis.
                        </p>
                    </div>
                    <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-6">
                        <p className="text-base font-extrabold text-ink">Analysing interview...</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Est. completion: less than 1 min
                        </p>
                        <ul className="mt-4 space-y-2 text-[13px]">
                            <li className="font-bold text-ink">Transcribing audio</li>
                            <li className="font-bold text-ink">Extracting key responses</li>
                            <li className="font-medium text-muted-foreground">
                                Scoring against evaluation criteria
                            </li>
                            <li className="font-medium text-muted-foreground">
                                Generating match summary
                            </li>
                        </ul>
                        <p className="mt-4 text-[11px] text-muted-foreground">
                            This page will refresh automatically when the analysis is ready.
                        </p>
                    </div>
                </div>
            ) : (
                <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
                    <div className="space-y-5">
                        <section className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-6">
                            <h2 className="text-lg font-extrabold text-ink">Why this score</h2>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                {profile.blocks.summary.summary ||
                                    reasoning?.narrative ||
                                    'Insight summary will appear when analysis succeeds.'}
                            </p>
                        </section>
                        <section className="grid gap-4 md:grid-cols-2">
                            <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                                <h3 className="mb-3 text-sm font-bold text-ink">Top Strengths</h3>
                                <ul className="space-y-2">
                                    {(strengths.length ? strengths : ['No strengths listed yet']).map(
                                        (s) => (
                                            <li key={s} className="flex gap-2 text-[13px] text-muted-foreground">
                                                <span className="font-bold text-[var(--wavvy-brand-deep)]">
                                                    [+]
                                                </span>
                                                {s}
                                            </li>
                                        ),
                                    )}
                                </ul>
                            </div>
                            <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                                <h3 className="mb-3 text-sm font-bold text-ink">Areas to Improve</h3>
                                <ul className="space-y-2">
                                    {(improvements.length
                                        ? improvements
                                        : ['No improvement notes yet']
                                    ).map((s) => (
                                        <li key={s} className="flex gap-2 text-[13px] text-muted-foreground">
                                            <span className="font-bold text-muted-foreground">[-]</span>
                                            {s}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </section>
                        <section className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-6">
                            <h2 className="text-base font-extrabold text-ink">AI Screening Recording</h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                {profile.blocks.interview.recordingKey
                                    ? 'Recording available via signed media access.'
                                    : 'No recording key yet.'}
                            </p>
                        </section>
                        <section className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-6">
                            <h2 className="text-base font-extrabold text-ink">
                                Interview Transcript (AI Auto-graded)
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Transcript blocks appear when the transcript worker finishes.
                            </p>
                        </section>
                    </div>
                    <aside className="space-y-4">
                        <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                            <h3 className="mb-3 text-sm font-bold text-ink">Candidate Details</h3>
                            <dl className="space-y-3 text-[13px]">
                                <div>
                                    <dt className="text-muted-foreground">Applied Date</dt>
                                    <dd className="font-medium text-ink">
                                        {profile.blocks.interview.interviewDate
                                            ? new Date(
                                                  profile.blocks.interview.interviewDate,
                                              ).toLocaleDateString()
                                            : '—'}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-muted-foreground">Email</dt>
                                    <dd className="font-medium text-ink">
                                        {profile.blocks.identity.email}
                                    </dd>
                                </div>
                            </dl>
                        </div>
                        <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                            <h3 className="mb-2 text-sm font-bold text-ink">Resume (PDF)</h3>
                            <Button
                                variant="outline"
                                className="w-full rounded-[99px] font-bold"
                                onClick={() => void downloadPdf()}
                            >
                                Download PDF
                            </Button>
                        </div>
                        <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                            <h3 className="mb-2 text-sm font-bold text-ink">Recruiter Notes</h3>
                            {profile.notes ? (
                                <p className="mb-3 text-[13px] text-muted-foreground">{profile.notes}</p>
                            ) : null}
                            {(showNote || !profile.notes) && (
                                <>
                                    <Textarea
                                        placeholder="Add internal candidate notes..."
                                        value={noteDraft}
                                        onChange={(e) => setNoteDraft(e.target.value)}
                                        className="min-h-[96px]"
                                    />
                                    <Button
                                        className="mt-3 w-full rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                                        loading={notesMutation.isPending}
                                        onClick={() => notesMutation.mutate()}
                                    >
                                        Save Note
                                    </Button>
                                </>
                            )}
                        </div>
                    </aside>
                </div>
            )}
        </div>
    );
}

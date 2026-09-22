import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Check, Plus } from 'lucide-react';
import { WavvyAPI } from '@/api/base/config';
import type { IRecruitment } from '@/api/core/recruitment';
import { RouteURL } from '@/routes/paths';
import { CreateStepper } from '@/components/recruitment/create-stepper';
import { Button } from '@/components/ui/Button';
import { toast } from 'sonner';

/** Figma `hifi-published-confirmation` 18:4321 — post-publish, not a create step */
export default function PublishedConfirmation() {
    const { id = '' } = useParams();
    const navigate = useNavigate();

    const { data: recruitment } = useQuery({
        queryKey: ['recruitment', id],
        enabled: Boolean(id),
        queryFn: async () => {
            const res = await WavvyAPI.recruitment.get(id);
            if (res.error) throw new Error(res.message || 'Failed to load');
            return res.data as IRecruitment;
        },
    });

    const title =
        recruitment?.basicInformation?.title ||
        recruitment?.basicInformation?.roleName ||
        recruitment?.title ||
        'Recruitment';
    const invitePath = `${window.location.origin}/i/${id}`;
    const qCount = recruitment?.interviewSetup?.questions?.length ?? 0;
    const minutes = recruitment?.interviewSetup?.estimatedMinutes;

    return (
        <div className="mx-auto w-full max-w-[1136px]">
            <CreateStepper activeFrame={5} />

            <div className="mb-8 flex flex-col items-center text-center">
                <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-[var(--wavvy-brand-tint)]">
                    <Check className="size-8 text-[var(--wavvy-brand-deep)]" strokeWidth={2.5} />
                </div>
                <h1 className="text-[28px] font-extrabold text-ink">
                    Interview Published Successfully!
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    The {title} role is live and ready for candidate screening.
                </p>
            </div>

            <div className="mb-8 grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                    <h2 className="mb-3 text-base font-bold text-ink">Share Interview</h2>
                    <div className="flex items-center gap-2 rounded-lg bg-[var(--wavvy-page)] p-2">
                        <code className="flex-1 truncate px-2 text-xs text-[#4a4d54]">{invitePath}</code>
                        <Button
                            size="sm"
                            className="h-7 shrink-0 rounded-md px-2.5 text-xs font-bold text-[var(--wavvy-ink)]"
                            onClick={async () => {
                                await navigator.clipboard.writeText(invitePath);
                                toast.success('Link copied');
                            }}
                        >
                            Copy Link
                        </Button>
                    </div>
                    <div className="mt-4 flex gap-3 text-sm">
                        <button
                            type="button"
                            className="font-bold text-[var(--wavvy-brand-deep)]"
                            onClick={() => navigate(RouteURL.recruitmentOverview(id))}
                        >
                            Preview as Candidate
                        </button>
                        <button
                            type="button"
                            className="text-muted-foreground"
                            onClick={() => navigate(RouteURL.recruitmentCreateReview(id))}
                        >
                            Edit Interview
                        </button>
                    </div>
                </div>

                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                    <h2 className="mb-3 text-base font-bold text-ink">Interview Configuration</h2>
                    <dl className="space-y-3 text-sm">
                        <div>
                            <dt className="text-[11px] font-bold uppercase text-muted-foreground">
                                Role Title
                            </dt>
                            <dd className="font-bold text-ink">{title}</dd>
                        </div>
                        <div>
                            <dt className="text-[11px] font-bold uppercase text-muted-foreground">
                                Questions Count
                            </dt>
                            <dd className="font-bold text-ink">{qCount} Questions</dd>
                        </div>
                        <div>
                            <dt className="text-[11px] font-bold uppercase text-muted-foreground">
                                Duration
                            </dt>
                            <dd className="font-bold text-ink">
                                {minutes ? `${minutes} Minutes` : '—'}
                            </dd>
                        </div>
                    </dl>
                </div>

                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                    <h2 className="mb-3 text-base font-bold text-ink">Invitation Email</h2>
                    <div className="rounded-lg bg-[var(--wavvy-page)] p-3 text-xs leading-relaxed text-muted-foreground">
                        <p className="mb-2 font-medium text-[#4a4d54]">
                            Subject: Interview Invitation: {title}
                        </p>
                        Dear Candidate, You are invited to complete our initial structured AI screening
                        for the {title} role.
                    </div>
                </div>
            </div>

            <div className="flex justify-center gap-3">
                <Button
                    variant="outline"
                    className="h-[43px] rounded-[99px] border-[var(--wavvy-hairline)] bg-white"
                    iconBefore={<Plus className="size-4" />}
                    onClick={() => navigate(RouteURL.recruitmentNew)}
                >
                    Create Another Interview
                </Button>
                <Button
                    className="h-[43px] rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                    onClick={() => navigate(RouteURL.recruitments)}
                >
                    Go to All Recruitments
                </Button>
            </div>
        </div>
    );
}

import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { WavvyAPI } from '@/api/base/config';
import type { IRecruitment } from '@/api/core/recruitment';
import { HubHeader } from '@/components/recruitment/hub-header';
import { Button } from '@/components/ui/Button';
import { Label } from '@/components/ui/Label';
import { Switch } from '@/components/ui/Switch';
import { Textarea } from '@/components/ui/Textarea';
import { toast } from 'sonner';

const schema = z.object({
    allowLateSubmissions: z.boolean(),
    notifyOnComplete: z.boolean(),
    notes: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

/** Figma `hifi-recruitment-settings-tab` 18:2706 — wired to API-supported settings only */
export default function HubSettings() {
    const { id = '' } = useParams();
    const qc = useQueryClient();

    const { data: recruitment } = useQuery({
        queryKey: ['recruitment', id],
        enabled: Boolean(id),
        queryFn: async () => {
            const res = await WavvyAPI.recruitment.get(id);
            if (res.error) throw new Error(res.message || 'Failed to load');
            return res.data as IRecruitment;
        },
    });

    const form = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            allowLateSubmissions: false,
            notifyOnComplete: true,
            notes: '',
        },
    });

    useEffect(() => {
        if (!recruitment?.settings) return;
        form.reset({
            allowLateSubmissions: Boolean(recruitment.settings.allowLateSubmissions),
            notifyOnComplete: recruitment.settings.notifyOnComplete !== false,
            notes: recruitment.settings.notes || '',
        });
    }, [recruitment, form]);

    const save = useMutation({
        mutationFn: async (values: FormValues) => {
            const res = await WavvyAPI.recruitment.putSettings(id, values);
            if (res.error) throw new Error(res.message || 'Save failed');
            return res.data;
        },
        onSuccess: () => {
            void qc.invalidateQueries({ queryKey: ['recruitment', id] });
            toast.success('Settings saved');
        },
        onError: (err: Error) => toast.error(err.message),
    });

    return (
        <div className="mx-auto w-full max-w-6xl">
            <HubHeader
                title={recruitment?.title || 'Recruitment'}
                status={recruitment?.status}
                active="settings"
            />

            <form
                onSubmit={form.handleSubmit((v) => save.mutate(v))}
                className="grid gap-4 lg:grid-cols-2"
            >
                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                    <h2 className="mb-4 text-base font-bold text-ink">Interview Settings</h2>
                    <div className="space-y-5">
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <Label>Allow late submissions</Label>
                                <p className="text-xs text-muted-foreground">
                                    Candidates may submit after the deadline.
                                </p>
                            </div>
                            <Switch
                                checked={form.watch('allowLateSubmissions')}
                                onCheckedChange={(v) => form.setValue('allowLateSubmissions', v)}
                            />
                        </div>
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <Label>Notify on complete</Label>
                                <p className="text-xs text-muted-foreground">
                                    Alert when a candidate finishes the interview.
                                </p>
                            </div>
                            <Switch
                                checked={form.watch('notifyOnComplete')}
                                onCheckedChange={(v) => form.setValue('notifyOnComplete', v)}
                            />
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                    <h2 className="mb-4 text-base font-bold text-ink">Sharing & Access</h2>
                    <div className="mb-3 flex items-center gap-2 rounded-xl border border-[var(--wavvy-hairline)] bg-[var(--wavvy-page)] p-2">
                        <code className="flex-1 truncate px-2 text-xs text-muted-foreground">
                            {typeof window !== 'undefined'
                                ? `${window.location.origin}/i/${id}`
                                : `/i/${id}`}
                        </code>
                        <Button
                            type="button"
                            size="sm"
                            className="rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                            onClick={async () => {
                                await navigator.clipboard.writeText(
                                    `${window.location.origin}/i/${id}`,
                                );
                                toast.success('Link copied');
                            }}
                        >
                            Copy Link
                        </Button>
                    </div>
                    <Label htmlFor="notes">Internal notes</Label>
                    <Textarea
                        id="notes"
                        rows={4}
                        className="mt-1.5 border-[var(--wavvy-hairline)]"
                        {...form.register('notes')}
                    />
                </div>

                <div className="col-span-full">
                    <Button
                        type="submit"
                        loading={save.isPending}
                        className="rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                    >
                        Save Settings
                    </Button>
                </div>
            </form>
        </div>
    );
}

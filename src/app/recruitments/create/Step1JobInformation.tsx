import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { WavvyAPI } from '@/api/base/config';
import type { IRecruitment } from '@/api/core/recruitment';
import { RouteURL } from '@/routes/paths';
import { CreateStepper } from '@/components/recruitment/create-stepper';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Label } from '@/components/ui/Label';
import { toast } from 'sonner';

const schema = z.object({
    title: z.string().min(1, 'Job title is required'),
    department: z.string().optional(),
    seniority: z.string().optional(),
    location: z.string().optional(),
    employmentType: z.string().optional(),
    description: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

/** Figma `hifi-step-1-job-information` 18:3423 — Product Step 1 */
export default function CreateStep1() {
    const { id = '' } = useParams();
    const navigate = useNavigate();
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
            title: '',
            department: '',
            seniority: '',
            location: '',
            employmentType: '',
            description: '',
        },
    });

    useEffect(() => {
        if (!recruitment) return;
        const b = recruitment.basicInformation || {};
        form.reset({
            title: b.title || b.roleName || recruitment.title || '',
            department: b.department || '',
            seniority: b.seniority || '',
            location: b.location || '',
            employmentType: b.employmentType || '',
            description: b.description || '',
        });
    }, [recruitment, form]);

    const save = useMutation({
        mutationFn: async (values: FormValues) => {
            const res = await WavvyAPI.recruitment.putStep1(id, {
                title: values.title,
                roleName: values.title,
                department: values.department,
                seniority: values.seniority,
                location: values.location,
                employmentType: values.employmentType,
                description: values.description,
            });
            if (res.error) throw new Error(res.message || 'Save failed');
            return res.data;
        },
        onSuccess: () => {
            void qc.invalidateQueries({ queryKey: ['recruitment', id] });
            navigate(RouteURL.recruitmentCreateCriteria(id));
        },
        onError: (err: Error) => toast.error(err.message),
    });

    return (
        <div className="mx-auto w-full max-w-5xl">
            <CreateStepper activeFrame={1} />
            <h1 className="text-2xl font-extrabold text-ink">Job Information</h1>
            <p className="mt-1 mb-6 text-sm text-muted-foreground">
                Tell us about the role to initialize automatic evaluation models.
            </p>

            <form
                onSubmit={form.handleSubmit((v) => save.mutate(v))}
                className="grid gap-4 lg:grid-cols-2"
            >
                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5 lg:col-span-1">
                    <h2 className="mb-3 text-base font-bold text-ink">Paste Job Description</h2>
                    <Textarea
                        rows={10}
                        placeholder="Paste the full job description…"
                        className="resize-none border-[var(--wavvy-hairline)]"
                        {...form.register('description')}
                    />
                    <div className="mt-3 rounded-xl bg-[var(--wavvy-brand-tint)] px-3 py-2.5 text-xs text-[var(--wavvy-brand-deep)]">
                        AI extracts key responsibilities and required skills automatically once pasted.
                    </div>
                </div>

                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-5">
                    <h2 className="mb-4 text-base font-bold text-ink">Role Details</h2>
                    <div className="space-y-4">
                        {(
                            [
                                ['title', 'Job Title'],
                                ['department', 'Department'],
                                ['seniority', 'Seniority'],
                                ['location', 'Location'],
                                ['employmentType', 'Job Type'],
                            ] as const
                        ).map(([name, label]) => (
                            <div key={name} className="space-y-1.5">
                                <Label htmlFor={name}>{label}</Label>
                                <Input
                                    id={name}
                                    className="border-[var(--wavvy-hairline)]"
                                    {...form.register(name)}
                                />
                                {name === 'title' && form.formState.errors.title && (
                                    <p className="text-xs text-destructive">
                                        {form.formState.errors.title.message}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="col-span-full mt-4 flex items-center justify-between">
                    <Button
                        type="button"
                        variant="outline"
                        className="rounded-[99px]"
                        onClick={() => navigate(RouteURL.recruitments)}
                    >
                        Back
                    </Button>
                    <Button
                        type="submit"
                        loading={save.isPending}
                        className="rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                    >
                        Continue to Evaluation Criteria
                    </Button>
                </div>
            </form>
        </div>
    );
}

import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { AuthLayout, AUTH_PANELS } from '@/components/layouts/auth-layout';
import { SignupProgress, SIGNUP_DRAFT_KEY } from '@/components/base/auth/register-form';
import { WavvyAPI } from '@/api/base/config';
import storage from '@/services/storage';
import { RouteURL } from '@/routes/paths';
import { toast } from '@/components/ui/Toast';
import { cn } from '@/lib/cn';

const ROLES = [
    {
        id: 'in-house' as const,
        title: 'In-house Recruiter',
        description: 'Manage internal pipelines, active roles, and coordinate direct hiring teams.',
    },
    {
        id: 'hr-manager' as const,
        title: 'HR Manager',
        description:
            'Oversee department operations, review AI insight scorecards, and finalize offers.',
    },
    {
        id: 'staffing-agency' as const,
        title: 'Staffing Agency',
        description:
            'Source and screen candidates asynchronous-style on behalf of multiple external clients.',
    },
    {
        id: 'freelance' as const,
        title: 'Freelance Recruiter',
        description:
            'Independent talent scout sourcing candidates for bespoke technical contract projects.',
    },
];

type Draft = {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
};

/** Figma hifi-desktop-signup-step-3 — role selection; registers via API (skips invented company step). */
const RegisterRole = () => {
    const navigate = useNavigate();
    const [role, setRole] = useState<(typeof ROLES)[number]['id']>('in-house');
    const [draft, setDraft] = useState<Draft | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const raw = sessionStorage.getItem(SIGNUP_DRAFT_KEY);
        if (!raw) {
            navigate(RouteURL.register, { replace: true });
            return;
        }
        try {
            setDraft(JSON.parse(raw) as Draft);
        } catch {
            navigate(RouteURL.register, { replace: true });
        }
    }, [navigate]);

    const onSubmit = async () => {
        if (!draft) return;
        setSubmitting(true);
        setError(null);
        try {
            const response = await WavvyAPI.auth.registerUser({
                firstName: draft.firstName,
                lastName: draft.lastName,
                email: draft.email,
                password: draft.password,
                userType: 'recruiter',
            });

            if (response.error) {
                setError(response.message || 'Registration failed. Please try again.');
                setSubmitting(false);
                return;
            }

            storage.keepLegacy('userEmail', draft.email);
            storage.keepLegacy('wavvy.signup.role', role);
            sessionStorage.removeItem(SIGNUP_DRAFT_KEY);
            toast.success('Registration successful! Please verify your email.');
            navigate(RouteURL.activateAccount);
        } catch {
            setError('An unexpected error occurred. Please try again.');
            setSubmitting(false);
        }
    };

    return (
        <AuthLayout
            panel={AUTH_PANELS.signupRole}
            formHeader={
                <>
                    <SignupProgress step={3} />
                    <div>
                        <h1 className="text-[28px] font-extrabold leading-[38px] text-[var(--wavvy-ink)]">
                            Select Your Role
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Choose the profile that best describes your daily recruiting operations
                        </p>
                    </div>
                </>
            }
            formFooter={
                <p className="mt-auto pt-10 text-center text-sm text-muted-foreground">
                    Changed your mind?{' '}
                    <Link to={RouteURL.register} className="font-bold text-[var(--wavvy-brand-deep)]">
                        Start over
                    </Link>
                </p>
            }
        >
            <div className="mt-8 flex flex-col gap-[10px]">
                {ROLES.map((item) => {
                    const selected = role === item.id;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setRole(item.id)}
                            className={cn(
                                'flex w-full items-center gap-4 rounded-xl border px-4 py-[16px] text-left transition-colors',
                                selected
                                    ? 'border-[var(--wavvy-brand-deep)] bg-[var(--wavvy-brand-tint)]'
                                    : 'border-[var(--wavvy-hairline)] bg-white',
                            )}
                        >
                            <span
                                className={cn(
                                    'flex size-4 shrink-0 items-center justify-center border',
                                    selected
                                        ? 'rounded-[8px] border-[var(--wavvy-brand-deep)] bg-white'
                                        : 'rounded-full border-[var(--wavvy-hairline)] bg-white',
                                )}
                            >
                                {selected && (
                                    <span className="size-2 rounded-full bg-[var(--wavvy-brand-deep)]" />
                                )}
                            </span>
                            <span>
                                <span className="block text-sm font-extrabold text-[var(--wavvy-ink)]">
                                    {item.title}
                                </span>
                                <span
                                    className={cn(
                                        'mt-0.5 block text-xs',
                                        selected
                                            ? 'text-[var(--wavvy-brand-deep)]'
                                            : 'text-muted-foreground',
                                    )}
                                >
                                    {item.description}
                                </span>
                            </span>
                        </button>
                    );
                })}

                {error && <p className="text-sm text-destructive">{error}</p>}

                <Button
                    type="button"
                    loading={submitting}
                    onClick={() => void onSubmit()}
                    className="mt-4 h-12 w-full rounded-[99px] bg-primary text-[15px] font-bold text-[var(--wavvy-ink)]"
                    iconAfter={<ArrowRight className="size-[14px]" />}
                >
                    Create Recruiter Account
                </Button>
            </div>
        </AuthLayout>
    );
};

export default RegisterRole;

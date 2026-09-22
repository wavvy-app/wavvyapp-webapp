import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { registerStep1Schema, type RegisterStep1Values } from './validation';
import { RouteURL } from '@/routes/paths';
import { cn } from '@/lib/cn';

const SIGNUP_DRAFT_KEY = 'wavvy.signup.draft';

const fieldClass =
    'h-[43px] rounded-lg border border-[var(--wavvy-hairline)] bg-white px-4 text-sm text-[var(--wavvy-ink)] shadow-none focus-visible:ring-1 focus-visible:ring-primary';

export function SignupProgress({ step }: { step: 1 | 3 }) {
    const filled = step === 1 ? 1 : 3;
    return (
        <div className="mb-8 flex flex-col gap-2">
            <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--wavvy-brand-deep)]">SETUP PROGRESS</span>
                <span className="text-xs font-bold text-muted-foreground">
                    Step {step === 1 ? 1 : 3} of 3
                </span>
            </div>
            <div className="flex gap-2">
                {[1, 2, 3].map((n) => (
                    <span
                        key={n}
                        className={cn(
                            'h-1.5 flex-1 rounded-[3px]',
                            n <= filled ? 'bg-primary' : 'bg-[var(--wavvy-hairline)]',
                        )}
                    />
                ))}
            </div>
        </div>
    );
}

/** Figma hifi-desktop-signup-step-1 — no invented step-2; continues to role step-3. */
const RegisterForm = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterStep1Values>({
        resolver: zodResolver(registerStep1Schema),
        defaultValues: { fullName: '', email: '', password: '', confirmPassword: '' },
    });

    const onSubmit = (data: RegisterStep1Values) => {
        const parts = data.fullName.trim().split(/\s+/);
        const firstName = parts[0] || data.fullName;
        const lastName = parts.slice(1).join(' ') || firstName;
        sessionStorage.setItem(
            SIGNUP_DRAFT_KEY,
            JSON.stringify({
                firstName,
                lastName,
                email: data.email,
                password: data.password,
            }),
        );
        navigate(RouteURL.registerRole);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-[16px]">
            <div className="flex flex-col gap-[6px]">
                <Label htmlFor="fullName" className="text-xs font-bold text-[var(--wavvy-ink)]">
                    Full Name
                </Label>
                <Input
                    id="fullName"
                    placeholder="Sarah Jenkins"
                    className={fieldClass}
                    {...register('fullName')}
                />
                {errors.fullName && (
                    <p className="text-sm text-destructive">{errors.fullName.message}</p>
                )}
            </div>

            <div className="flex flex-col gap-[6px]">
                <Label htmlFor="email" className="text-xs font-bold text-[var(--wavvy-ink)]">
                    Work Email
                </Label>
                <Input
                    id="email"
                    type="email"
                    placeholder="sarah.jenkins@acme.co"
                    className={fieldClass}
                    {...register('email')}
                />
                {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            </div>

            <div className="flex flex-col gap-[6px]">
                <Label htmlFor="password" className="text-xs font-bold text-[var(--wavvy-ink)]">
                    Create Password
                </Label>
                <div className="relative">
                    <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••••••"
                        className={cn(fieldClass, 'pr-10')}
                        {...register('password')}
                    />
                    <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                        {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                </div>
                <p className="text-[11px] text-muted-foreground">
                    Must include at least 1 uppercase letter, 1 number, and 1 special symbol.
                </p>
                {errors.password && (
                    <p className="text-sm text-destructive">{errors.password.message}</p>
                )}
            </div>

            <div className="flex flex-col gap-[6px]">
                <Label htmlFor="confirmPassword" className="text-xs font-bold text-[var(--wavvy-ink)]">
                    Confirm Password
                </Label>
                <div className="relative">
                    <Input
                        id="confirmPassword"
                        type={showConfirm ? 'text' : 'password'}
                        placeholder="••••••••••••"
                        className={cn(fieldClass, 'pr-10')}
                        {...register('confirmPassword')}
                    />
                    <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                        onClick={() => setShowConfirm((v) => !v)}
                        aria-label={showConfirm ? 'Hide password' : 'Show password'}
                    >
                        {showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                </div>
                {errors.confirmPassword && (
                    <p className="text-sm text-destructive">{errors.confirmPassword.message}</p>
                )}
            </div>

            <Button
                type="submit"
                loading={isSubmitting}
                className="mt-2 h-12 w-full rounded-[99px] bg-primary text-[15px] font-bold text-[var(--wavvy-ink)]"
                iconAfter={<ArrowRight className="size-[14px]" />}
            >
                Continue to Company Info
            </Button>

            <p className="mt-10 text-center text-sm text-muted-foreground">
                Already have a recruiter account?{' '}
                <Link to={RouteURL.login} className="font-bold text-[var(--wavvy-brand-deep)]">
                    Log in
                </Link>
            </p>
        </form>
    );
};

export { SIGNUP_DRAFT_KEY };
export default RegisterForm;

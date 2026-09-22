import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Checkbox } from '@/components/ui/Checkbox';
import { loginSchema, type LoginFormValues } from './validation';
import { WavvyAPI } from '@/api/base/config';
import { persistAuthFromResponse } from '@/services/storage';
import { getOnboardingRoute } from '@/utils/onboarding';
import { RouteURL } from '@/routes/paths';
import { toast } from '@/components/ui/Toast';
import { cn } from '@/lib/cn';

const fieldClass =
    'h-[43px] rounded-lg border border-[var(--wavvy-hairline)] bg-white px-4 text-sm text-[var(--wavvy-ink)] shadow-none focus-visible:ring-1 focus-visible:ring-primary';

const LoginForm = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: '', password: '', rememberMe: true },
    });

    const rememberMe = watch('rememberMe');

    const onSubmit = async (data: LoginFormValues) => {
        try {
            const response = await WavvyAPI.auth.loginUser({
                email: data.email,
                password: data.password,
            });

            if (response.error) {
                setError('root', {
                    type: 'server',
                    message: response.message || 'Invalid email or password',
                });
                return;
            }

            if (response.data?.token) {
                persistAuthFromResponse(response);
            }

            try {
                const onboardingStatus = await WavvyAPI.user.getOnboardingStatus();
                if (onboardingStatus.error === false && onboardingStatus.data) {
                    const statusData = onboardingStatus.data as {
                        step?: number;
                        status?: string;
                        userType?: string;
                    };
                    const route = getOnboardingRoute(
                        statusData.step || 0,
                        statusData.status || 'not-started',
                        statusData.userType,
                    );
                    navigate(route);
                    if (statusData.status === 'completed') {
                        toast.success('Login successful!');
                    }
                } else {
                    navigate(RouteURL.onboarding);
                }
            } catch {
                navigate(RouteURL.onboarding);
            }
        } catch {
            setError('root', {
                type: 'server',
                message: 'An unexpected error occurred. Please try again.',
            });
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-12 flex flex-col gap-[22px]">
            <div className="flex flex-col gap-[6px]">
                <Label htmlFor="email" className="text-xs font-bold text-[var(--wavvy-ink)]">
                    Work Email Address
                </Label>
                <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="sarah.jenkins@acme.co"
                    className={fieldClass}
                    {...register('email')}
                    aria-invalid={!!errors.email}
                />
                {errors.email && (
                    <p className="text-sm text-destructive">{errors.email.message}</p>
                )}
            </div>

            <div className="flex flex-col gap-[6px]">
                <Label htmlFor="password" className="text-xs font-bold text-[var(--wavvy-ink)]">
                    Password
                </Label>
                <div className="relative">
                    <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        placeholder="••••••••••••"
                        className={cn(fieldClass, 'pr-10')}
                        {...register('password')}
                        aria-invalid={!!errors.password}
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
                {errors.password && (
                    <p className="text-sm text-destructive">{errors.password.message}</p>
                )}
            </div>

            <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-[8px]">
                    <Checkbox
                        checked={!!rememberMe}
                        onCheckedChange={(v) => setValue('rememberMe', v === true)}
                        className="size-[18px] rounded border-[var(--wavvy-brand-deep)] data-[state=checked]:bg-[var(--wavvy-brand-tint)] data-[state=checked]:text-[var(--wavvy-brand-deep)]"
                    />
                    <span className="text-[13px] font-semibold text-[var(--wavvy-ink)]">
                        Remember me
                    </span>
                </label>
                <Link
                    to={RouteURL.forgotPassword}
                    className="text-[13px] font-bold text-[var(--wavvy-brand-deep)]"
                >
                    Forgot password?
                </Link>
            </div>

            {errors.root && <p className="text-sm text-destructive">{errors.root.message}</p>}

            <Button
                type="submit"
                loading={isSubmitting}
                className="h-12 w-full rounded-[99px] bg-primary text-[15px] font-bold text-[var(--wavvy-ink)] hover:bg-primary/90"
                iconAfter={<ArrowRight className="size-[14px]" />}
            >
                Log In
            </Button>
        </form>
    );
};

export default LoginForm;

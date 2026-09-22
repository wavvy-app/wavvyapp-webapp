import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { AuthLayout, AUTH_PANELS } from '@/components/layouts/auth-layout';
import { WavvyBrandMark } from '@/components/base/common/WavvyBrandMark';
import { forgotPasswordSchema, type ForgotPasswordFormValues } from '@/components/base/auth/validation';
import { WavvyAPI } from '@/api/base/config';
import storage from '@/services/storage';
import { RouteURL } from '@/routes/paths';

const fieldClass =
    'h-[43px] rounded-lg border border-[var(--wavvy-hairline)] bg-white px-4 text-sm text-[var(--wavvy-ink)] shadow-none focus-visible:ring-1 focus-visible:ring-primary';

/** Figma hifi-forgot-password — visual matches "Send reset link"; API still delivers OTP. */
const ForgotPassword = () => {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<ForgotPasswordFormValues>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: { email: '' },
    });

    const onSubmit = async (data: ForgotPasswordFormValues) => {
        try {
            storage.keepLegacy('userEmail', data.email);
            const response = await WavvyAPI.auth.forgotPassword({ email: data.email });
            if (response.error) {
                setError('root', {
                    type: 'server',
                    message: response.message || 'Failed to send reset email.',
                });
                return;
            }
            navigate(RouteURL.resetPasswordSuccess, { state: { email: data.email } });
        } catch {
            setError('root', {
                type: 'server',
                message: 'An unexpected error occurred. Please try again.',
            });
        }
    };

    return (
        <AuthLayout
            panel={AUTH_PANELS.forgot}
            formHeader={
                <div>
                    <WavvyBrandMark variant="light" />
                    <div className="mt-6">
                        <h1 className="text-[28px] font-extrabold leading-[38px] text-[var(--wavvy-ink)]">
                            Reset your password
                        </h1>
                        <p className="mt-2 max-w-[640px] text-sm leading-[21px] text-muted-foreground">
                            Enter your workspace email address and we&apos;ll send you a secure link
                            to reset your account credentials.
                        </p>
                    </div>
                </div>
            }
            formFooter={
                <div className="mt-auto rounded-lg bg-[var(--wavvy-page)] px-4 py-[16px] text-left text-[13px] leading-[18px] text-muted-foreground">
                    Tip: Be sure to check your spam or promotions folder if you don&apos;t receive
                    the email within 2 minutes.
                </div>
            }
        >
            <form onSubmit={handleSubmit(onSubmit)} className="mt-10 flex flex-col gap-6">
                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="email" className="text-[13px] font-bold text-[var(--wavvy-ink)]">
                        Work Email Address
                    </Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        className={fieldClass}
                        {...register('email')}
                    />
                    {errors.email && (
                        <p className="text-sm text-destructive">{errors.email.message}</p>
                    )}
                    {errors.root && (
                        <p className="text-sm text-destructive">{errors.root.message}</p>
                    )}
                </div>

                <Button
                    type="submit"
                    loading={isSubmitting}
                    className="h-12 w-full rounded-[99px] bg-primary text-[15px] font-bold text-[var(--wavvy-ink)]"
                    iconAfter={<ArrowRight className="size-[14px]" />}
                >
                    Send reset link
                </Button>

                <Link
                    to={RouteURL.login}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[var(--wavvy-brand-deep)]"
                >
                    <ArrowLeft className="size-[14px]" />
                    Back to login
                </Link>
            </form>
        </AuthLayout>
    );
};

export default ForgotPassword;

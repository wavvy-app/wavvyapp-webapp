import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { AuthLayout, AUTH_PANELS } from '@/components/layouts/auth-layout';
import { WavvyBrandMark } from '@/components/base/common/WavvyBrandMark';
import { RouteURL } from '@/routes/paths';
import storage from '@/services/storage';

/** Figma hifi-password-reset-sent */
const PasswordResetSent = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const emailFromState = (location.state as { email?: string } | null)?.email;
    const email = emailFromState || storage.fetch('userEmail') || 'you@company.com';

    return (
        <AuthLayout
            panel={AUTH_PANELS.forgot}
            formHeader={<WavvyBrandMark variant="light" />}
            formFooter={
                <div className="mt-auto rounded-lg bg-[#fef3c7] px-4 py-[16px] text-left text-[13px] font-semibold leading-[18px] text-[#92400e]">
                    Note: The verification link will expire in 30 minutes for security purposes.
                </div>
            }
        >
            <div className="mt-12 flex flex-col items-center text-center">
                <div className="flex size-12 items-center justify-center rounded-[24px] bg-[var(--wavvy-brand-tint)]">
                    <Check className="size-6 text-[var(--wavvy-brand-deep)]" strokeWidth={2.5} />
                </div>
                <h1 className="mt-4 text-[28px] font-extrabold leading-[38px] text-[var(--wavvy-ink)]">
                    Check your email
                </h1>
                <p className="mt-2 max-w-[640px] text-[15px] leading-[22.5px] text-muted-foreground">
                    We&apos;ve sent a secure password reset link to {email}. Please click the link
                    inside that email to finalize your account updates.
                </p>

                <Button
                    type="button"
                    variant="outline"
                    className="mt-10 h-12 w-full rounded-[99px] border-[var(--wavvy-hairline)] text-[15px] font-bold text-[var(--wavvy-ink)]"
                    onClick={() => {
                        window.location.href = 'mailto:';
                    }}
                >
                    Open email app
                </Button>

                <Link
                    to={RouteURL.login}
                    className="mt-4 inline-flex items-center justify-center gap-2 text-sm font-bold text-[var(--wavvy-brand-deep)]"
                >
                    <ArrowLeft className="size-[14px]" />
                    Back to login
                </Link>

                {/* API still uses OTP; keep as tertiary text — not on Figma 18:5123. */}
                <button
                    type="button"
                    className="mt-3 text-xs font-medium text-muted-foreground underline-offset-2 hover:underline"
                    onClick={() => navigate(RouteURL.verifyOtp)}
                >
                    Enter verification code instead
                </button>
            </div>
        </AuthLayout>
    );
};

export default PasswordResetSent;

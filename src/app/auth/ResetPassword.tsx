import { AuthLayout, AUTH_PANELS } from '@/components/layouts/auth-layout';
import { WavvyBrandMark } from '@/components/base/common/WavvyBrandMark';
import ResetPasswordForm from '@/components/base/auth/reset-password';

const ResetPassword = () => {
    return (
        <AuthLayout
            panel={AUTH_PANELS.forgot}
            formHeader={
                <div>
                    <WavvyBrandMark variant="light" />
                    <h1 className="mt-6 text-[28px] font-extrabold text-[var(--wavvy-ink)]">
                        Create a new password
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Choose a strong password for your recruiter account
                    </p>
                </div>
            }
        >
            <div className="mt-8">
                <ResetPasswordForm />
            </div>
        </AuthLayout>
    );
};

export default ResetPassword;

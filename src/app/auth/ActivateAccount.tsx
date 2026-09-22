import { AuthLayout, AUTH_PANELS } from '@/components/layouts/auth-layout';
import { WavvyBrandMark } from '@/components/base/common/WavvyBrandMark';
import OtpForm from '@/components/base/auth/otp-form';
import { OtpType } from '@/utils/enums.util';
import storage from '@/services/storage';
import { RouteURL } from '@/routes/paths';

const ActivateAccount = () => {
    const email = (storage.getUserEmail() || storage.fetch('userEmail') || '') as string;

    return (
        <AuthLayout
            panel={AUTH_PANELS.signup}
            formHeader={
                <div>
                    <WavvyBrandMark variant="light" />
                    <h1 className="mt-6 text-[28px] font-extrabold text-[var(--wavvy-ink)]">
                        Enter activation code
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        We sent a 6-digit code to your email address
                    </p>
                </div>
            }
        >
            <div className="mt-8">
                <OtpForm
                    email={email}
                    otpType={OtpType.ACTIVATEACCOUNT}
                    successMessage="Account activated successfully!"
                    redirectTo={RouteURL.onboardingWelcome}
                />
            </div>
        </AuthLayout>
    );
};

export default ActivateAccount;

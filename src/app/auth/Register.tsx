import { AuthLayout, AUTH_PANELS } from '@/components/layouts/auth-layout';
import RegisterForm, { SignupProgress } from '@/components/base/auth/register-form';

const Register = () => {
    return (
        <AuthLayout
            panel={AUTH_PANELS.signup}
            formHeader={
                <>
                    <SignupProgress step={1} />
                    <div>
                        <h1 className="text-[28px] font-extrabold leading-[38px] text-[var(--wavvy-ink)]">
                            Account Details
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Let&apos;s get your personal recruiter credentials set up first
                        </p>
                    </div>
                </>
            }
        >
            <div className="mt-8">
                <RegisterForm />
            </div>
        </AuthLayout>
    );
};

export default Register;

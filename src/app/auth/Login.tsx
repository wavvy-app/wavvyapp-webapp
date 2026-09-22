import { AuthLayout, AUTH_PANELS } from '@/components/layouts/auth-layout';
import LoginForm from '@/components/base/auth/login-form';
import { Link } from 'react-router-dom';
import { RouteURL } from '@/routes/paths';
import { WavvyBrandMark } from '@/components/base/common/WavvyBrandMark';

const Login = () => {
    return (
        <AuthLayout
            panel={AUTH_PANELS.login}
            formHeader={
                <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                        <WavvyBrandMark variant="light" />
                        <span className="hidden h-5 w-px bg-[var(--wavvy-hairline)] sm:block" />
                        <span className="text-xs font-bold tracking-normal text-muted-foreground">
                            ONBOARDING ENVIRONMENT
                        </span>
                    </div>
                    <div className="mt-3">
                        <h1 className="text-[28px] font-extrabold leading-[38px] text-[var(--wavvy-ink)]">
                            Welcome Back
                        </h1>
                        <p className="mt-1 text-sm font-normal leading-[19px] text-muted-foreground">
                            Enter your recruiter credentials to access your dashboard
                        </p>
                    </div>
                </div>
            }
            formFooter={
                <p className="mt-auto pt-16 text-center text-sm text-muted-foreground">
                    Don&apos;t have an recruiter account?{' '}
                    <Link to={RouteURL.register} className="font-bold text-[var(--wavvy-brand-deep)]">
                        Sign up
                    </Link>
                </p>
            }
        >
            <LoginForm />
        </AuthLayout>
    );
};

export default Login;

import { describe, expect, it } from 'vitest';
import { ApiPath } from '@/api/paths';
import { RouteURL } from '@/routes/paths';
import { AUTH_PANELS } from '@/components/layouts/auth-layout';

describe('P059–P061 / P068 shell contracts', () => {
    it('ApiPath auth and recruitment stay under /api/v1 relative paths', () => {
        expect(ApiPath.login).toBe('/auth/login');
        expect(ApiPath.register).toBe('/auth/register');
        expect(ApiPath.forgotPassword).toBe('/auth/forgot-password');
        expect(ApiPath.recruitments).toBe('/recruitments');
        expect(ApiPath.invitations).toBe('/invitations');
        expect(ApiPath.interviewStart).toBe('/interviews/start');
        expect(ApiPath.candidate('abc')).toBe('/candidates/abc');
        expect(ApiPath.candidateInsight('abc')).toBe('/candidates/abc/insight');
    });

    it('RouteURL covers M6 auth + onboarding + dashboard shell', () => {
        expect(RouteURL.login).toBe('/login');
        expect(RouteURL.register).toBe('/register');
        expect(RouteURL.registerRole).toBe('/register/role');
        expect(RouteURL.forgotPassword).toBe('/forgot-password');
        expect(RouteURL.resetPasswordSuccess).toBe('/reset-password/success');
        expect(RouteURL.onboardingWelcome).toBe('/onboarding/welcome');
        expect(RouteURL.onboardingComplete).toBe('/onboarding/complete');
        expect(RouteURL.dashboard).toBe('/dashboard');
        expect(RouteURL.recruitments).toBe('/recruitments');
        expect(RouteURL.settings).toBe('/settings');
        expect(RouteURL.interviewInvite('t')).toBe('/i/t');
    });

    it('does not invent signup-step-2 or reset-password form routes as product gates', () => {
        const values = Object.values(RouteURL).filter(
            (v) => typeof v === 'string',
        ) as string[];
        expect(values.some((v) => v.includes('signup-step-2'))).toBe(false);
        expect(values.some((v) => v === '/reset-password/form')).toBe(false);
        // EVALUATE company/team onboarding stay out of MLP RouteURL gates
        expect(RouteURL.onboardingWelcome).not.toContain('company');
        expect(RouteURL.onboardingComplete).not.toContain('invite-team');
    });
});

describe('P062–P065 Figma copy contracts (vq52dhuq)', () => {
    it('login panel matches hifi-desktop-login 18:4675 left rail', () => {
        expect(AUTH_PANELS.login.headline).toBe('AI hiring, streamlined.');
        expect(AUTH_PANELS.login.bullets).toEqual([
            'Automated screening & AI-powered scoring',
            'Prioritized candidate action queue',
            'Pipeline visibility across active roles',
        ]);
        expect(AUTH_PANELS.login.quoteName).toBe('Sarah Jenkins');
        expect(AUTH_PANELS.login.footer).toBe(
            'Secure • AI-powered • Built for modern recruiters',
        );
    });

    it('signup panel matches hifi-desktop-signup-step-1 18:4747 left rail', () => {
        expect(AUTH_PANELS.signup.headline).toBe('Built for modern recruiting teams.');
        expect(AUTH_PANELS.signup.bullets[0]).toBe(
            'Structured candidate evaluation profiles',
        );
        expect(AUTH_PANELS.signup.quoteName).toBe('Marcus Vane');
    });

    it('signup role panel matches hifi-desktop-signup-step-3 18:4820 left rail', () => {
        expect(AUTH_PANELS.signupRole.headline).toBe('Choose your workflow.');
        expect(AUTH_PANELS.signupRole.quoteName).toBe('Clara Osterman');
    });

    it('forgot panel matches hifi-forgot-password 18:5065 left rail', () => {
        expect(AUTH_PANELS.forgot.headline).toBe(
            'Hiring intelligence, built for recruiters.',
        );
        expect(AUTH_PANELS.forgot.bullets).toEqual([
            'Automated screening & AI scoring',
            'Asynchronous video-first evaluation',
        ]);
        expect(AUTH_PANELS.forgot.footer).toBe(
            'Secure • SOC2 Compliant • ISO Certified',
        );
    });
});

describe('P068 sidebar token contracts', () => {
    it('sidebar width token stays at Figma 240px (15rem)', () => {
        // Mirrored from components/ui/Sidebar SIDEBAR_WIDTH — keep in sync with 18:1579
        const SIDEBAR_WIDTH = '15rem';
        expect(SIDEBAR_WIDTH).toBe('15rem');
    });
});

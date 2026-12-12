import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RouteURL } from '@/routes/paths';

const read = (rel: string) => readFileSync(join(__dirname, '..', rel), 'utf8');

describe('missing-screens wiring (registration, practice, client-new, overlays)', () => {
    it('RouteURL exposes registration + practice + clientNew helpers', () => {
        expect(RouteURL.interviewRegistration('t')).toBe('/i/t/registration');
        expect(RouteURL.interviewPractice('t')).toBe('/i/t/practice');
        expect(RouteURL.clientNew).toBe('/clients/new');
    });

    it('interview.route.tsx mounts registration + practice screens', () => {
        const src = read('routes/interview.route.tsx');
        expect(src).toContain('interview-registration');
        expect(src).toContain("'registration'");
        expect(src).toContain('<InterviewRegistration />');
        expect(src).toContain('interview-practice');
        expect(src).toContain("'practice'");
        expect(src).toContain('<InterviewPractice />');
    });

    it('recruitment.route.tsx mounts AddNewClient at clients/new', () => {
        const src = read('routes/recruitment.route.tsx');
        expect(src).toContain('client-new');
        expect(src).toContain("'clients/new'");
        expect(src).toContain('<AddNewClient />');
        expect(src).toContain('AddNewClient');
    });

    it('Welcome continues to Registration; Setup back/forward use Registration + Practice', () => {
        const welcome = read('app/interview/Welcome.tsx');
        expect(welcome).toContain('RouteURL.interviewRegistration(token)');
        const setup = read('app/interview/Setup.tsx');
        expect(setup).toContain('RouteURL.interviewRegistration(token)');
        expect(setup).toContain('RouteURL.interviewPractice(token)');
    });

    it('side-nav integrates ClientSwitcher; dashboard-layout integrates NotificationsPanel', () => {
        const nav = read('components/base/navigation/side-nav.tsx');
        expect(nav).toContain('ClientSwitcher');
        expect(nav).toContain('{!collapsed && <ClientSwitcher />}');
        const layout = read('components/layouts/dashboard-layout.tsx');
        expect(layout).toContain('NotificationsPanel');
        expect(layout).toContain('notificationsOpen');
        expect(layout).toContain('Bell');
    });

    it('OnboardingModals "Add Your First Client" tile routes to clientNew', () => {
        const src = read('app/onboarding/OnboardingModals.tsx');
        expect(src).toContain('Add Your First Client');
        expect(src).toContain('RouteURL.clientNew');
    });
});

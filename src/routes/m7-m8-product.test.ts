import { describe, expect, it } from 'vitest';
import { ApiPath } from '@/api/paths';
import { RouteURL } from '@/routes/paths';
import { routeDevMock } from '@/api/dev/mock-router';

describe('P069–P100 route + API contracts', () => {
    it('RouteURL covers M7 candidate hub + M8 invitation flow', () => {
        expect(RouteURL.recruitmentCandidate('r1', 'c1')).toBe(
            '/recruitments/r1/candidates/c1',
        );
        expect(RouteURL.recruitmentCompare('r1')).toBe('/recruitments/r1/compare');
        expect(RouteURL.interviewInvite('tok')).toBe('/i/tok');
        expect(RouteURL.interviewWelcome('tok')).toBe('/i/tok/welcome');
        expect(RouteURL.interviewSetup('tok')).toBe('/i/tok/setup');
        expect(RouteURL.interviewRecording('tok')).toBe('/i/tok/interview');
        expect(RouteURL.interviewProcessing('tok')).toBe('/i/tok/processing');
        expect(RouteURL.interviewComplete('tok')).toBe('/i/tok/complete');
        expect(RouteURL.interviewError('tok')).toBe('/i/tok/error');
    });

    it('does not invent EVALUATE registration/practice product routes', () => {
        const values = Object.values(RouteURL).filter((v) => typeof v === 'string') as string[];
        const fns = [
            RouteURL.interviewInvite('t'),
            RouteURL.interviewWelcome('t'),
            RouteURL.interviewSetup('t'),
            RouteURL.interviewRecording('t'),
        ];
        expect(values.some((v) => v.includes('registration'))).toBe(false);
        expect(fns.some((v) => v.includes('practice'))).toBe(false);
        expect(fns.some((v) => v.includes('registration'))).toBe(false);
    });

    it('ApiPath candidate + invitation endpoints stay under /api/v1 relative paths', () => {
        expect(ApiPath.candidates('abc')).toBe('/recruitments/abc/candidates');
        expect(ApiPath.compareCandidates('abc')).toBe('/recruitments/abc/compare');
        expect(ApiPath.candidate('c1')).toBe('/candidates/c1');
        expect(ApiPath.invitationRedeem('tok')).toBe('/invitations/redeem/tok');
        expect(ApiPath.interviewStart).toBe('/interviews/start');
    });

    it('isDev mock redeems invitation without recruiter JWT', () => {
        const res = routeDevMock({
            method: 'GET',
            path: ApiPath.invitationRedeem('dev-token'),
            payload: {},
        });
        expect(res.error).toBe(false);
        expect((res.data as { recruitment: { title: string } }).recruitment.title).toBeTruthy();
    });

    it('isDev mock starts interview session', () => {
        const res = routeDevMock({
            method: 'POST',
            path: ApiPath.interviewStart,
            payload: { inviteToken: 'dev-token' },
        });
        expect(res.error).toBe(false);
        expect((res.data as { questions: unknown[] }).questions.length).toBeGreaterThan(0);
    });

    it('isDev mock returns empty candidates list honestly', () => {
        const create = routeDevMock({
            method: 'POST',
            path: ApiPath.recruitments,
            payload: { title: 'Test role' },
        });
        const id = (create.data as { id: string }).id;
        const list = routeDevMock({
            method: 'GET',
            path: `${ApiPath.candidates(id)}?page=1&limit=20`,
            payload: {},
        });
        expect(list.error).toBe(false);
        expect(list.data).toEqual([]);
    });

    it('isDev mock candidate profile returns pending insight blocks', () => {
        const res = routeDevMock({
            method: 'GET',
            path: ApiPath.candidate('dev-cand-1'),
            payload: {},
        });
        expect(res.error).toBe(false);
        const profile = res.data as {
            blocks: { score: { insightStatus: string; score: number | null } };
        };
        expect(profile.blocks.score.insightStatus).toBe('pending');
        expect(profile.blocks.score.score).toBeNull();
    });
});

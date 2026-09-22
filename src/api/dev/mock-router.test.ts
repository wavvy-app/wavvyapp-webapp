import { beforeEach, describe, expect, it } from 'vitest';
import { DEV_MOCK_JWT } from './mock-envelope';
import { routeDevMock } from './mock-router';
import { getDevMockStore, resetDevMockStore } from './mock-store';

describe('routeDevMock', () => {
    beforeEach(() => {
        resetDevMockStore();
    });

    it('returns a login envelope the SPA can persist', () => {
        const res = routeDevMock({
            method: 'POST',
            path: '/auth/login',
            payload: { email: 'dev@wavvy.local', password: 'password' },
        });

        expect(res.error).toBe(false);
        expect(res.status).toBe(200);
        expect(res.data.token).toBe(DEV_MOCK_JWT);
        expect(res.data.token.split('.')).toHaveLength(3);
        expect(res.data._id).toBeTruthy();
        expect(res.data.email).toBe('dev@wavvy.local');
        expect(res.data.userType).toBe('recruiter');
    });

    it('accepts forgot-password without a live mailbox', () => {
        const res = routeDevMock({
            method: 'POST',
            path: '/auth/forgot-password',
            payload: { email: 'anyone@company.com' },
        });

        expect(res.error).toBe(false);
        expect(res.data.email).toBe('anyone@company.com');
    });

    it('defaults onboarding to not-started so login walks the welcome screen', () => {
        const res = routeDevMock({
            method: 'GET',
            path: '/user/onboard/status',
            payload: {},
        });

        expect(res.error).toBe(false);
        expect(res.data.status).toBe('not-started');
        expect(res.data.step).toBe(0);
    });

    it('creates a recruitment with an id', () => {
        const res = routeDevMock({
            method: 'POST',
            path: '/recruitments',
            payload: {},
        });

        expect(res.error).toBe(false);
        expect(res.data.id).toMatch(/^dev-rec-/);
        expect(getDevMockStore().recruitments[res.data.id]).toBeTruthy();
    });

    it('does not fail unmatched paths', () => {
        const res = routeDevMock({
            method: 'POST',
            path: '/not-a-real-endpoint',
            payload: { hello: 'world' },
        });

        expect(res.error).toBe(false);
        expect(res.data.hello).toBe('world');
    });
});

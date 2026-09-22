import { describe, expect, it } from 'vitest';
import { isDev, type IsDevEnv } from './is-dev';

const localOn: IsDevEnv = {
    DEV: true,
    PROD: false,
    VITE_IS_DEV: 'true',
    VITE_APP_ENVIRONMENT: 'development',
};

describe('isDev', () => {
    it('is true only in Vite DEV with VITE_IS_DEV opted in', () => {
        expect(isDev(localOn)).toBe(true);
        expect(isDev({ ...localOn, VITE_IS_DEV: '1' })).toBe(true);
        expect(isDev({ ...localOn, VITE_IS_DEV: 'YES' })).toBe(true);
        expect(isDev({ ...localOn, VITE_IS_DEV: 'on' })).toBe(true);
    });

    it('is false when the opt-in flag is off', () => {
        expect(isDev({ ...localOn, VITE_IS_DEV: 'false' })).toBe(false);
        expect(isDev({ ...localOn, VITE_IS_DEV: '' })).toBe(false);
        expect(isDev({ DEV: true, PROD: false, VITE_APP_ENVIRONMENT: 'development' })).toBe(
            false,
        );
    });

    it('is false when Vite PROD is true even if the flag is on', () => {
        expect(
            isDev({
                DEV: false,
                PROD: true,
                VITE_IS_DEV: 'true',
                VITE_APP_ENVIRONMENT: 'development',
            }),
        ).toBe(false);
    });

    it('is false for staging and production environment labels', () => {
        expect(isDev({ ...localOn, VITE_APP_ENVIRONMENT: 'staging' })).toBe(false);
        expect(isDev({ ...localOn, VITE_APP_ENVIRONMENT: 'prod' })).toBe(false);
        expect(isDev({ ...localOn, VITE_APP_ENVIRONMENT: 'production' })).toBe(false);
        expect(
            isDev({
                DEV: true,
                PROD: false,
                VITE_IS_DEV: 'true',
                VITE_ENVIRONMENT: 'production',
            }),
        ).toBe(false);
    });

    it('is false when Vite DEV is not true', () => {
        expect(isDev({ ...localOn, DEV: false })).toBe(false);
        expect(isDev({ ...localOn, DEV: undefined })).toBe(false);
    });
});

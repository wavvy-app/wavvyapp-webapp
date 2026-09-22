import type { IAPIResponse } from '@/utils/interfaces.util';

/** Dummy 3-part JWT so `storage.checkToken()` accepts the session. Not a real signature. */
export const DEV_MOCK_JWT = 'eyJhbGciOiJub25lIn0.eyJzdWIiOiJkZXYtdXNlciJ9.dev';

export const DEV_USER_ID = 'dev-user-1';

export function ok(data: unknown = {}, extra: Partial<IAPIResponse> = {}): IAPIResponse {
    return {
        error: false,
        errors: [],
        data,
        message: extra.message ?? 'ok',
        status: extra.status ?? 200,
        count: extra.count,
        total: extra.total,
        pagination: extra.pagination,
        token: extra.token,
        report: extra.report,
    };
}

export function fail(message: string, status = 400, data: unknown = null): IAPIResponse {
    return {
        error: true,
        errors: [message],
        data,
        message,
        status,
    };
}

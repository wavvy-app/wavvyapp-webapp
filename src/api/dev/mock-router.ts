import type { CallApiDTO } from '@/dtos/axios.dto';
import type { IAPIResponse } from '@/utils/interfaces.util';
import type { IRecruitment, IRecruitmentListItem, IRecruitmentQuestion } from '@/api/core/recruitment';
import { ApiPath } from '@/api/paths';
import { DEV_MOCK_JWT, DEV_USER_ID, fail, ok } from './mock-envelope';
import {
    emptyRecruitment,
    getDevMockStore,
    nextRecruitmentId,
    patchDevMockStore,
    upsertRecruitment,
    type DevMockUser,
} from './mock-store';

const MOCK_DELAY_MS = 40;

function splitPath(path: string): { pathname: string; search: URLSearchParams } {
    const q = path.indexOf('?');
    if (q === -1) {
        return { pathname: path, search: new URLSearchParams() };
    }
    return {
        pathname: path.slice(0, q),
        search: new URLSearchParams(path.slice(q + 1)),
    };
}

function payloadRecord(payload: unknown): Record<string, unknown> {
    if (payload && typeof payload === 'object' && !(payload instanceof FormData)) {
        return payload as Record<string, unknown>;
    }
    return {};
}

function stringField(payload: unknown, key: string, fallback = ''): string {
    const value = payloadRecord(payload)[key];
    return typeof value === 'string' ? value : fallback;
}

function currentUser(email?: string): DevMockUser {
    const store = getDevMockStore();
    if (store.user) {
        if (email && email !== store.user.email) {
            const next = { ...store.user, email };
            patchDevMockStore({ user: next });
            return next;
        }
        return store.user;
    }
    const user: DevMockUser = {
        _id: DEV_USER_ID,
        id: DEV_USER_ID,
        email: email || 'dev@wavvy.local',
        firstName: 'Dev',
        lastName: 'Recruiter',
        userType: 'recruiter',
    };
    patchDevMockStore({ user });
    return user;
}

function authData(email?: string) {
    const user = currentUser(email);
    return {
        ...user,
        token: DEV_MOCK_JWT,
        businessType: 'company',
    };
}

function toListItem(r: IRecruitment): IRecruitmentListItem {
    return {
        id: r.id,
        title: r.title,
        status: r.status,
        location: r.basicInformation.location ?? null,
        publishedAt: r.publishedAt,
        updatedAt: r.updatedAt,
        createdAt: r.createdAt,
    };
}

function listRecruitments(search: URLSearchParams) {
    const page = Number(search.get('page') || '1') || 1;
    const limit = Number(search.get('limit') || '20') || 20;
    const status = search.get('status');
    const all = Object.values(getDevMockStore().recruitments);
    const filtered = status ? all.filter((r) => r.status === status) : all;
    const start = (page - 1) * limit;
    const slice = filtered.slice(start, start + limit);
    return ok(slice.map(toListItem), { count: slice.length, total: filtered.length });
}

function getRecruitment(id: string): IAPIResponse {
    const rec = getDevMockStore().recruitments[id];
    if (!rec) return fail('Recruitment not found', 404);
    return ok(rec);
}

function generatedQuestions(): IRecruitmentQuestion[] {
    return [
        {
            id: 'dev-q-1',
            prompt: 'Walk through a recent project you led end to end.',
            order: 1,
            timeLimitSeconds: 120,
            expectedSignals: ['ownership', 'clarity'],
        },
        {
            id: 'dev-q-2',
            prompt: 'How do you handle conflicting priorities with hiring managers?',
            order: 2,
            timeLimitSeconds: 90,
            expectedSignals: ['judgment', 'communication'],
        },
        {
            id: 'dev-q-3',
            prompt: 'What would you do in the first 90 days in this role?',
            order: 3,
            timeLimitSeconds: 120,
            expectedSignals: ['planning'],
        },
    ];
}

function matchRecruitmentPath(pathname: string): { id: string; rest: string } | null {
    const prefix = `${ApiPath.recruitments}/`;
    if (!pathname.startsWith(prefix)) return null;
    const rest = pathname.slice(prefix.length);
    const slash = rest.indexOf('/');
    if (slash === -1) {
        return rest ? { id: rest, rest: '' } : null;
    }
    return { id: rest.slice(0, slash), rest: rest.slice(slash + 1) };
}

function routeRecruitment(
    method: string,
    pathname: string,
    search: URLSearchParams,
    payload: unknown,
): IAPIResponse | null {
    if (pathname === ApiPath.recruitments) {
        if (method === 'GET') return listRecruitments(search);
        if (method === 'POST') {
            const title = stringField(payload, 'title', 'Untitled recruitment');
            const rec = emptyRecruitment(nextRecruitmentId(), title);
            upsertRecruitment(rec);
            return ok(rec);
        }
    }

    const matched = matchRecruitmentPath(pathname);
    if (!matched) return null;
    const { id, rest } = matched;
    const existing = getDevMockStore().recruitments[id];

    if (!rest) {
        if (method === 'GET') return getRecruitment(id);
        return fail('Method not allowed', 405);
    }

    if (!existing && rest !== '') return fail('Recruitment not found', 404);

    const rec = existing!;
    const touch = (next: IRecruitment) =>
        upsertRecruitment({ ...next, updatedAt: new Date().toISOString() });

    if (rest === 'step-1' && method === 'PUT') {
        const basic = payloadRecord(payload);
        const title =
            (typeof basic.title === 'string' && basic.title) ||
            (typeof basic.roleName === 'string' && basic.roleName) ||
            rec.title;
        return ok(
            touch({
                ...rec,
                title,
                basicInformation: { ...rec.basicInformation, ...basic },
            }),
        );
    }

    if (rest === 'step-2' && method === 'PUT') {
        return ok(
            touch({
                ...rec,
                jobRequirements: {
                    ...rec.jobRequirements,
                    ...payloadRecord(payload),
                },
            }),
        );
    }

    if (rest === 'step-3/config' && method === 'PUT') {
        const setup = payloadRecord(payload);
        return ok(
            touch({
                ...rec,
                interviewSetup: { ...rec.interviewSetup, ...setup, questions: rec.interviewSetup.questions },
            }),
        );
    }

    if (rest === 'questions' && method === 'GET') {
        return ok({ questions: rec.interviewSetup.questions });
    }

    if (rest === 'questions' && method === 'PUT') {
        const body = payloadRecord(payload);
        const questions = Array.isArray(body.questions)
            ? (body.questions as IRecruitmentQuestion[])
            : rec.interviewSetup.questions;
        return ok(
            touch({
                ...rec,
                interviewSetup: { ...rec.interviewSetup, questions },
            }),
        );
    }

    if (rest === 'generate-questions' && method === 'POST') {
        const questions = generatedQuestions();
        const next = touch({
            ...rec,
            interviewSetup: { ...rec.interviewSetup, questions, questionVersion: 1 },
        });
        return ok({ questions: next.interviewSetup.questions });
    }

    if (rest === 'publish' && method === 'POST') {
        const published = touch({
            ...rec,
            status: 'published',
            publishedAt: new Date().toISOString(),
        });
        return ok(published);
    }

    if (rest === 'settings' && method === 'PUT') {
        return ok(
            touch({
                ...rec,
                settings: { ...rec.settings, ...payloadRecord(payload) },
            }),
        );
    }

    if (rest === 'overview' && method === 'GET') {
        return ok({
            id: rec.id,
            title: rec.title,
            status: rec.status,
            publishedAt: rec.publishedAt,
            pipeline: {
                candidates: 0,
                invited: 0,
                completed: 0,
                insightReady: 0,
                note: 'isDev mock — no live candidates',
            },
            nextActions: [{ key: 'invite', label: 'Invite candidates' }],
        });
    }

    if (rest === 'analytics' && method === 'GET') {
        return ok({
            id: rec.id,
            status: rec.status,
            metrics: {
                invitesSent: 0,
                interviewsCompleted: 0,
                completionRate: null,
                averageInsightScore: null,
            },
            empty: true,
            note: 'isDev mock',
        });
    }

    if (rest === 'candidates' && method === 'GET') {
        return ok([], { count: 0, total: 0 });
    }

    if (rest === 'compare' && method === 'GET') {
        return ok({
            recruitmentId: id,
            candidates: [],
            winnerId: null,
            aiWinnerForbidden: true,
        });
    }

    return null;
}

function routeExact(method: string, pathname: string, payload: unknown): IAPIResponse | null {
    const body = payloadRecord(payload);

    if (pathname === ApiPath.login && method === 'POST') {
        return ok(authData(stringField(payload, 'email', 'dev@wavvy.local')));
    }

    if (pathname === ApiPath.register && method === 'POST') {
        currentUser(stringField(payload, 'email', 'dev@wavvy.local'));
        return ok({
            email: stringField(payload, 'email'),
            firstName: stringField(payload, 'firstName', 'Dev'),
            lastName: stringField(payload, 'lastName', 'Recruiter'),
        });
    }

    if (
        (pathname === ApiPath.activate ||
            pathname === ApiPath.verifyOtp ||
            pathname === ApiPath.verifyEmail) &&
        method === 'POST'
    ) {
        return ok(authData(stringField(payload, 'email')));
    }

    if (pathname === ApiPath.forgotPassword && method === 'POST') {
        return ok({ email: stringField(payload, 'email') }, { message: 'Reset link sent' });
    }

    if (pathname === ApiPath.resetPassword && method === 'POST') {
        return ok({ email: stringField(payload, 'email') }, { message: 'Password reset' });
    }

    if (pathname === ApiPath.resendOtp && method === 'POST') {
        return ok({ email: stringField(payload, 'email') }, { message: 'OTP sent' });
    }

    if (pathname === ApiPath.token && method === 'POST') {
        return ok(authData());
    }

    if (pathname === ApiPath.logout && method === 'POST') {
        return ok({});
    }

    if (pathname === ApiPath.loggedInUser && method === 'GET') {
        return ok(authData());
    }

    if (pathname === ApiPath.continue && method === 'POST') {
        return ok(authData());
    }

    if (pathname === ApiPath.oauthCallback && method === 'POST') {
        return ok(authData());
    }

    if (pathname === ApiPath.onboardStatus && method === 'GET') {
        return ok(getDevMockStore().onboarding);
    }

    if (
        (pathname === ApiPath.onboardUserType ||
            pathname === ApiPath.onboardBasicInfo ||
            pathname === ApiPath.onboardUserInfo ||
            pathname === ApiPath.onboardTalentInfo ||
            pathname === ApiPath.onboardBusinessInfo) &&
        method === 'POST'
    ) {
        const current = getDevMockStore().onboarding;
        patchDevMockStore({
            onboarding: {
                ...current,
                step: Math.max(current.step, 1),
                status: 'in-progress',
            },
        });
        return ok({ ...body, ...getDevMockStore().onboarding });
    }

    if (pathname === ApiPath.onboardComplete && method === 'POST') {
        patchDevMockStore({
            onboarding: { step: 5, status: 'completed', userType: 'recruiter' },
        });
        return ok(getDevMockStore().onboarding);
    }

    if (pathname === ApiPath.workspace && method === 'POST') {
        return ok({ id: 'dev-workspace-1', name: stringField(payload, 'name', 'Dev workspace') });
    }

    if (pathname === ApiPath.storageUpload && method === 'POST') {
        return ok({
            url: 'https://is-dev.invalid/upload.png',
            fileName: 'dev.png',
            s3Key: 'dev/upload.png',
        });
    }

    if (pathname === ApiPath.account && method === 'GET') {
        return ok(authData());
    }

    if (pathname === ApiPath.account && method === 'DELETE') {
        return ok({});
    }

    if (pathname === ApiPath.profile && (method === 'GET' || method === 'PUT')) {
        return ok({ ...authData(), ...body });
    }

    if (pathname === ApiPath.security && method === 'GET') {
        return ok({ twoFactorEnabled: false, lastPasswordChange: null });
    }

    if (pathname === ApiPath.updatePassword && method === 'POST') {
        return ok({});
    }

    if (pathname === ApiPath.twoFactor && method === 'GET') {
        return ok({ enabled: false, secret: null });
    }

    if (pathname === ApiPath.twoFactor && (method === 'POST' || method === 'DELETE')) {
        return ok({ enabled: method === 'POST' });
    }

    if (pathname === ApiPath.sessions && method === 'GET') {
        return ok(
            [
                {
                    id: 'dev-session-1',
                    current: true,
                    device: 'isDev browser',
                    lastActiveAt: new Date().toISOString(),
                },
            ],
            { count: 1, total: 1 },
        );
    }

    if (pathname === ApiPath.billing && method === 'GET') {
        return ok({ plan: 'isDev', status: 'active' });
    }

    if (pathname === ApiPath.subscriptions && method === 'GET') {
        return ok([], { count: 0, total: 0 });
    }

    if (pathname === ApiPath.paymentMethods && method === 'GET') {
        return ok([], { count: 0, total: 0 });
    }

    if (pathname === ApiPath.paymentMethods && method === 'POST') {
        return ok({ id: 'dev-pm-1', ...body });
    }

    if (pathname === ApiPath.invoices && method === 'GET') {
        return ok([], { count: 0, total: 0 });
    }

    if (pathname === ApiPath.plans && method === 'GET') {
        return ok([], { count: 0, total: 0 });
    }

    if (pathname === ApiPath.interviewStart && method === 'POST') {
        const practice = Boolean(body.practice);
        return ok(
            {
                id: 'dev-session-1',
                recruitmentId: 'dev-rec-1',
                candidateId: 'dev-cand-1',
                invitationId: 'dev-inv-1',
                questionVersion: 1,
                questions: generatedQuestions(),
                status: practice ? 'practice' : 'in_progress',
                isPractice: practice,
                currentQuestionIndex: 0,
                answers: [],
                analysisReady: false,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
            { message: 'Interview session started' },
        );
    }

    if (pathname === ApiPath.interviewUpload && method === 'POST') {
        return ok({
            uploadUrl: 'https://is-dev.invalid/upload',
            key: 'dev/recording.webm',
        });
    }

    if (pathname === ApiPath.interviewUploadComplete && method === 'POST') {
        return ok({ key: stringField(payload, 'key', 'dev/recording.webm') });
    }

    if (
        (pathname === ApiPath.users || pathname === `${ApiPath.users}/all`) &&
        method === 'GET'
    ) {
        return ok([], { count: 0, total: 0 });
    }

    if (pathname === ApiPath.talents && method === 'GET') {
        return ok([], { count: 0, total: 0 });
    }

    return null;
}

function catchAll(method: string, payload: unknown): IAPIResponse {
    if (method === 'GET') {
        return ok({}, { message: 'isDev mock' });
    }
    const body = payloadRecord(payload);
    return ok(body, { message: 'isDev mock' });
}

/**
 * Sync mock router for tests and the Axios intercept.
 * Never throws; unmatched paths still succeed so new screens can be walked.
 */
export function routeDevMock(params: Pick<CallApiDTO, 'method' | 'path' | 'payload'>): IAPIResponse {
    const method = (params.method || 'GET').toUpperCase();
    const { pathname, search } = splitPath(params.path || '/');

    const recruitment = routeRecruitment(method, pathname, search, params.payload);
    if (recruitment) return recruitment;

    if (pathname.startsWith(`${ApiPath.loggedInUser}/`) && method === 'GET') {
        return ok(authData());
    }

    if (pathname.startsWith(`${ApiPath.sessions}/`) && method === 'DELETE') {
        return ok({});
    }

    if (pathname.startsWith(`${ApiPath.paymentMethods}/`) && method === 'DELETE') {
        return ok({});
    }

    if (pathname.startsWith(`${ApiPath.talents}/`) && method === 'GET') {
        return ok({ id: pathname.split('/').pop(), email: 'talent@wavvy.local' });
    }

    if (pathname.startsWith(`${ApiPath.users}/`) && method === 'POST') {
        return ok(payloadRecord(params.payload));
    }

    const redeemMatch = pathname.match(/^\/invitations\/redeem\/([^/]+)$/);
    if (redeemMatch && method === 'GET') {
        return ok({
            invitation: {
                id: 'dev-inv-1',
                inviteeEmail: 'candidate@wavvy.local',
                inviteStatus: 'pending',
                expiresAt: new Date(Date.now() + 7 * 864e5).toISOString(),
                disclosuresAccepted: false,
                registration: null,
            },
            recruitment: {
                id: 'dev-rec-1',
                title: 'Senior Software Engineer',
                basicInformation: {
                    title: 'Senior Software Engineer',
                    roleName: 'Senior Software Engineer',
                    companyName: 'Acme Corp',
                },
            },
            disclosures: [
                { key: 'whyInterview', label: 'Why this interview is happening' },
                { key: 'responsesHandling', label: 'What happens to your responses' },
                {
                    key: 'aiDoesNotDecide',
                    label: 'AI assists; it does not decide hiring outcomes',
                },
            ],
        });
    }

    const disclosuresMatch = pathname.match(
        /^\/invitations\/redeem\/([^/]+)\/disclosures$/,
    );
    if (disclosuresMatch && method === 'POST') {
        return ok({ disclosuresAccepted: true });
    }

    const registrationMatch = pathname.match(
        /^\/invitations\/redeem\/([^/]+)\/registration$/,
    );
    if (registrationMatch && method === 'POST') {
        return ok(payloadRecord(params.payload));
    }

    const interviewProgress = pathname.match(/^\/interviews\/([^/]+)\/progress$/);
    if (interviewProgress && method === 'PUT') {
        return ok({
            id: interviewProgress[1],
            status: 'in_progress',
            currentQuestionIndex: Number(payloadRecord(params.payload).currentQuestionIndex || 0),
            questions: generatedQuestions(),
            answers: [],
            isPractice: false,
        });
    }

    const interviewComplete = pathname.match(/^\/interviews\/([^/]+)\/complete$/);
    if (interviewComplete && method === 'POST') {
        return ok({
            id: interviewComplete[1],
            status: 'completed',
            analysisReady: false,
            completedAt: new Date().toISOString(),
        });
    }

    const interviewFailure = pathname.match(/^\/interviews\/([^/]+)\/failure$/);
    if (interviewFailure && method === 'POST') {
        return ok({
            id: interviewFailure[1],
            lastError: payloadRecord(params.payload),
        });
    }

    const invitationResource = pathname.match(/^\/invitations\/resource\/([^/]+)$/);
    if (invitationResource && method === 'GET') {
        return ok([], { count: 0, total: 0 });
    }

    if (pathname === ApiPath.invitations && method === 'POST') {
        return ok({
            id: 'dev-inv-created',
            inviteToken: 'dev-invite-token',
            inviteeEmail: stringField(params.payload, 'inviteeEmail'),
            inviteStatus: 'pending',
            resourceId: stringField(params.payload, 'resourceId'),
        });
    }

    const candidateIdMatch = pathname.match(/^\/candidates\/([^/]+)(.*)$/);
    if (candidateIdMatch) {
        const candidateId = candidateIdMatch[1];
        const rest = candidateIdMatch[2] || '';
        if (rest === '' && method === 'GET') {
            return ok({
                id: candidateId,
                recruitmentId: 'dev-rec-1',
                invitationId: 'dev-inv-1',
                blocks: {
                    identity: {
                        email: 'candidate@wavvy.local',
                        firstName: 'Marta',
                        lastName: 'Kowalska',
                        status: 'completed',
                        isFavorite: false,
                    },
                    resume: { resumeKey: null, hasResume: false },
                    interview: {
                        interviewDate: new Date().toISOString(),
                        completedAt: new Date().toISOString(),
                        sessionId: 'dev-session-1',
                        sessionStatus: 'completed',
                        recordingKey: null,
                        analysisReady: false,
                    },
                    summary: { summary: null, insightStatus: 'pending' },
                    insights: { items: [], insightStatus: 'pending' },
                    score: { score: null, recommendation: null, insightStatus: 'pending' },
                    reasoning: { reasoning: null, insightStatus: 'pending' },
                },
                notes: '',
                humanActions: {
                    shortlistAllowed: true,
                    rejectAllowed: true,
                    notesEditable: true,
                    favoriteEditable: true,
                },
            });
        }
        if (rest === '/notes' && method === 'PUT') {
            return ok({ id: candidateId, notes: stringField(params.payload, 'notes') });
        }
        if (rest === '/favorite' && method === 'PUT') {
            return ok({
                id: candidateId,
                isFavorite: Boolean(payloadRecord(params.payload).isFavorite),
            });
        }
        if (rest === '/status' && method === 'PUT') {
            return ok({
                id: candidateId,
                status: stringField(params.payload, 'status'),
            });
        }
        if (rest.startsWith('/media/') && method === 'GET') {
            return ok({ url: null, pending: true });
        }
        if (rest === '/insight' && method === 'GET') {
            return ok({ status: 'pending', score: null, summary: null });
        }
        if (rest === '/insight/regenerate' && method === 'POST') {
            return ok({ status: 'pending' });
        }
    }

    const exact = routeExact(method, pathname, params.payload);
    if (exact) return exact;

    return catchAll(method, params.payload);
}

export async function resolveDevMock(params: CallApiDTO): Promise<IAPIResponse> {
    await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));
    return routeDevMock(params);
}

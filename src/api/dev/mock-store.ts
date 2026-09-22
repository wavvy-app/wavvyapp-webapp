import type { IRecruitment } from '@/api/core/recruitment';
import { DEV_USER_ID } from './mock-envelope';

const STORE_KEY = 'wavvy.isDev.v1';

export type DevMockUser = {
    _id: string;
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    userType: string;
};

export type DevMockOnboarding = {
    step: number;
    status: string;
    userType: string;
};

export type DevMockStore = {
    user: DevMockUser | null;
    onboarding: DevMockOnboarding;
    recruitments: Record<string, IRecruitment>;
};

function nowIso(): string {
    return new Date().toISOString();
}

export function emptyRecruitment(id: string, title = 'Untitled recruitment'): IRecruitment {
    const now = nowIso();
    return {
        id,
        recruiterId: DEV_USER_ID,
        title,
        status: 'draft',
        basicInformation: { title },
        jobRequirements: { criteria: [], mustHaves: [], niceToHaves: [] },
        interviewSetup: {
            questions: [],
            language: 'en',
            estimatedMinutes: 20,
            mediaMode: 'video',
        },
        settings: { allowLateSubmissions: false, notifyOnComplete: true },
        publishedAt: null,
        createdAt: now,
        updatedAt: now,
    };
}

function seedRecruitments(): Record<string, IRecruitment> {
    const now = nowIso();
    const sample = emptyRecruitment('dev-rec-sample', 'Senior Product Designer');
    sample.status = 'published';
    sample.publishedAt = now;
    sample.basicInformation = {
        title: 'Senior Product Designer',
        roleName: 'Product Designer',
        department: 'Design',
        location: 'Remote',
        employmentType: 'full-time',
        seniority: 'senior',
        description: 'isDev sample recruitment. Not a live API record.',
    };
    return { [sample.id]: sample };
}

function defaultStore(): DevMockStore {
    return {
        user: null,
        onboarding: { step: 0, status: 'not-started', userType: 'recruiter' },
        recruitments: seedRecruitments(),
    };
}

let memory = defaultStore();

function canPersist(): boolean {
    return typeof sessionStorage !== 'undefined';
}

function persist(): void {
    if (canPersist()) {
        sessionStorage.setItem(STORE_KEY, JSON.stringify(memory));
    }
}

function load(): DevMockStore {
    if (!canPersist()) return memory;
    try {
        const raw = sessionStorage.getItem(STORE_KEY);
        if (!raw) {
            memory = defaultStore();
            persist();
            return memory;
        }
        const parsed = JSON.parse(raw) as DevMockStore;
        memory = {
            user: parsed.user ?? null,
            onboarding: parsed.onboarding ?? defaultStore().onboarding,
            recruitments: parsed.recruitments ?? {},
        };
        return memory;
    } catch {
        memory = defaultStore();
        persist();
        return memory;
    }
}

export function resetDevMockStore(): void {
    memory = defaultStore();
    if (canPersist()) {
        sessionStorage.removeItem(STORE_KEY);
    }
}

export function getDevMockStore(): DevMockStore {
    return load();
}

export function patchDevMockStore(patch: Partial<DevMockStore>): DevMockStore {
    load();
    memory = {
        ...memory,
        ...patch,
        onboarding: patch.onboarding ?? memory.onboarding,
        recruitments: patch.recruitments ?? memory.recruitments,
    };
    persist();
    return memory;
}

export function upsertRecruitment(recruitment: IRecruitment): IRecruitment {
    load();
    memory.recruitments = { ...memory.recruitments, [recruitment.id]: recruitment };
    persist();
    return recruitment;
}

export function nextRecruitmentId(): string {
    return `dev-rec-${Date.now().toString(36)}`;
}

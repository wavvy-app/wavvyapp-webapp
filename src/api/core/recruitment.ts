import type { IAPIResponse } from '@/utils/interfaces.util';
import type AxiosService from '../base/axios';
import { ApiPath } from '../paths';

export type RecruitmentStatus = 'draft' | 'published';

export interface IBasicInformation {
    title?: string;
    roleName?: string;
    department?: string;
    location?: string;
    employmentType?: string;
    seniority?: string;
    description?: string;
}

export interface IJobRequirements {
    criteria?: Array<{
        id?: string;
        label: string;
        description?: string;
        weight?: number;
    }>;
    mustHaves?: string[];
    niceToHaves?: string[];
    notes?: string;
}

export interface IRecruitmentQuestion {
    id: string;
    prompt: string;
    order: number;
    timeLimitSeconds?: number;
    expectedSignals?: string[];
}

export interface IInterviewSetup {
    language?: string;
    estimatedMinutes?: number;
    mediaMode?: string;
    questions: IRecruitmentQuestion[];
    questionVersion?: number;
}

export interface IRecruitmentSettings {
    allowLateSubmissions?: boolean;
    notifyOnComplete?: boolean;
    notes?: string;
}

export interface IRecruitment {
    id: string;
    recruiterId: string;
    title: string;
    status: RecruitmentStatus;
    basicInformation: IBasicInformation;
    jobRequirements: IJobRequirements;
    interviewSetup: IInterviewSetup;
    settings: IRecruitmentSettings;
    publishedAt: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface IRecruitmentListItem {
    id: string;
    title: string;
    status: RecruitmentStatus;
    location: string | null;
    publishedAt: string | null;
    updatedAt: string;
    createdAt: string;
}

class RecruitmentAPI {
    constructor(private axiosService: AxiosService) {}

    private base(id?: string) {
        return id ? `${ApiPath.recruitments}/${id}` : ApiPath.recruitments;
    }

    create(title?: string): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'POST',
            path: this.base(),
            isAuth: true,
            payload: title ? { title } : {},
        });
    }

    list(params?: { page?: number; limit?: number; status?: string }): Promise<IAPIResponse> {
        const page = params?.page ?? 1;
        const limit = params?.limit ?? 20;
        const status = params?.status ? `&status=${encodeURIComponent(params.status)}` : '';
        return this.axiosService.call({
            type: 'default',
            method: 'GET',
            path: `${this.base()}?page=${page}&limit=${limit}${status}`,
            isAuth: true,
            payload: {},
        });
    }

    get(id: string): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'GET',
            path: this.base(id),
            isAuth: true,
            payload: {},
        });
    }

    putStep1(id: string, basicInformation: IBasicInformation): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'PUT',
            path: `${this.base(id)}/step-1`,
            isAuth: true,
            payload: basicInformation,
        });
    }

    putStep2(id: string, jobRequirements: IJobRequirements): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'PUT',
            path: `${this.base(id)}/step-2`,
            isAuth: true,
            payload: jobRequirements,
        });
    }

    putStep3Config(
        id: string,
        setup: Partial<Omit<IInterviewSetup, 'questions'>>,
    ): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'PUT',
            path: `${this.base(id)}/step-3/config`,
            isAuth: true,
            payload: setup,
        });
    }

    putQuestions(id: string, questions: IRecruitmentQuestion[]): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'PUT',
            path: `${this.base(id)}/questions`,
            isAuth: true,
            payload: { questions },
        });
    }

    getQuestions(id: string): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'GET',
            path: `${this.base(id)}/questions`,
            isAuth: true,
            payload: {},
        });
    }

    generateQuestions(id: string): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'POST',
            path: `${this.base(id)}/generate-questions`,
            isAuth: true,
            payload: {},
        });
    }

    publish(id: string): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'POST',
            path: `${this.base(id)}/publish`,
            isAuth: true,
            payload: {},
        });
    }

    putSettings(id: string, settings: IRecruitmentSettings): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'PUT',
            path: `${this.base(id)}/settings`,
            isAuth: true,
            payload: settings,
        });
    }

    getOverview(id: string): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'GET',
            path: `${this.base(id)}/overview`,
            isAuth: true,
            payload: {},
        });
    }

    getAnalytics(id: string): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'GET',
            path: `${this.base(id)}/analytics`,
            isAuth: true,
            payload: {},
        });
    }
}

export default RecruitmentAPI;

import type { IAPIResponse } from '@/utils/interfaces.util';
import type AxiosService from '../base/axios';
import { ApiPath } from '../paths';

export type CandidateStatus =
    | 'invited'
    | 'in_progress'
    | 'completed'
    | 'shortlisted'
    | 'rejected';

export interface ICandidateListItem {
    id: string;
    recruitmentId: string;
    email: string;
    firstName?: string;
    lastName?: string;
    status: CandidateStatus | string;
    completedAt?: string | null;
    interviewDate?: string | null;
    isFavorite?: boolean;
    matchScore?: number | null;
    aiRecommendation?: string | null;
    insightStatus?: string;
    createdAt: string;
    updatedAt: string;
}

export interface ICandidateProfile {
    id: string;
    recruitmentId: string;
    invitationId: string;
    blocks: {
        identity: {
            email: string;
            firstName?: string;
            lastName?: string;
            phone?: string;
            linkedInUrl?: string;
            status: string;
            isFavorite?: boolean;
        };
        resume: { resumeKey: string | null; hasResume: boolean };
        interview: {
            interviewDate?: string | null;
            completedAt?: string | null;
            sessionId?: string | null;
            sessionStatus?: string | null;
            recordingKey?: string | null;
            analysisReady?: boolean;
        };
        summary: { summary: string | null; insightStatus: string };
        insights: { items: unknown[]; insightStatus: string };
        score: {
            score: number | null;
            recommendation: string | null;
            insightStatus: string;
        };
        reasoning: {
            reasoning: {
                strengths?: string[];
                improvements?: string[];
                narrative?: string;
            } | null;
            insightStatus: string;
            errorMessage?: string;
        };
    };
    notes?: string;
    humanActions: {
        shortlistAllowed: boolean;
        rejectAllowed: boolean;
        notesEditable: boolean;
        favoriteEditable: boolean;
    };
}

class CandidateAPI {
    constructor(private axiosService: AxiosService) {}

    list(
        recruitmentId: string,
        params?: {
            page?: number;
            limit?: number;
            q?: string;
            status?: string;
            favorite?: string;
            sort?: string;
        },
    ): Promise<IAPIResponse> {
        const page = params?.page ?? 1;
        const limit = params?.limit ?? 20;
        const qs = new URLSearchParams({ page: String(page), limit: String(limit) });
        if (params?.q) qs.set('q', params.q);
        if (params?.status) qs.set('status', params.status);
        if (params?.favorite) qs.set('favorite', params.favorite);
        if (params?.sort) qs.set('sort', params.sort);
        return this.axiosService.call({
            type: 'default',
            method: 'GET',
            path: `${ApiPath.candidates(recruitmentId)}?${qs.toString()}`,
            isAuth: true,
            payload: {},
        });
    }

    compare(recruitmentId: string, ids: string[]): Promise<IAPIResponse> {
        const qs = new URLSearchParams({ ids: ids.join(',') });
        return this.axiosService.call({
            type: 'default',
            method: 'GET',
            path: `${ApiPath.compareCandidates(recruitmentId)}?${qs.toString()}`,
            isAuth: true,
            payload: {},
        });
    }

    get(id: string): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'GET',
            path: ApiPath.candidate(id),
            isAuth: true,
            payload: {},
        });
    }

    updateNotes(id: string, notes: string): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'PUT',
            path: ApiPath.candidateNotes(id),
            isAuth: true,
            payload: { notes },
        });
    }

    updateFavorite(id: string, isFavorite: boolean): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'PUT',
            path: ApiPath.candidateFavorite(id),
            isAuth: true,
            payload: { isFavorite },
        });
    }

    updateStatus(id: string, status: 'shortlisted' | 'rejected'): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'PUT',
            path: ApiPath.candidateStatus(id),
            isAuth: true,
            payload: { status },
        });
    }

    getMedia(id: string, kind: 'resume' | 'recording'): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'GET',
            path: ApiPath.candidateMedia(id, kind),
            isAuth: true,
            payload: {},
        });
    }

    getInsight(id: string): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'GET',
            path: ApiPath.candidateInsight(id),
            isAuth: true,
            payload: {},
        });
    }

    regenerateInsight(id: string): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'POST',
            path: ApiPath.candidateInsightRegenerate(id),
            isAuth: true,
            payload: {},
        });
    }
}

export default CandidateAPI;

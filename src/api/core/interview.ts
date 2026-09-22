import type { IAPIResponse } from '@/utils/interfaces.util';
import type AxiosService from '../base/axios';
import { ApiPath } from '../paths';

export interface IInterviewQuestion {
    id: string;
    prompt: string;
    order: number;
    timeLimitSeconds?: number;
    expectedSignals?: string[];
}

export interface IInterviewSession {
    id: string;
    recruitmentId: string;
    candidateId: string;
    invitationId: string;
    questionVersion: number;
    questions: IInterviewQuestion[];
    status: string;
    isPractice: boolean;
    currentQuestionIndex: number;
    answers: Array<{
        questionId: string;
        mediaKey?: string;
        durationSeconds?: number;
    }>;
    recordingKey?: string | null;
    resumeKey?: string | null;
    analysisReady?: boolean;
    completedAt?: string | null;
    lastError?: { code?: string; message?: string } | null;
    createdAt: string;
    updatedAt: string;
}

class InterviewAPI {
    constructor(private axiosService: AxiosService) {}

    start(payload: { inviteToken: string; practice?: boolean }): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'POST',
            path: ApiPath.interviewStart,
            isAuth: false,
            payload,
        });
    }

    progress(
        id: string,
        payload: {
            currentQuestionIndex?: number;
            answer?: {
                questionId: string;
                mediaKey?: string;
                durationSeconds?: number;
            };
        },
    ): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'PUT',
            path: ApiPath.interviewProgress(id),
            isAuth: false,
            payload,
        });
    }

    complete(id: string): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'POST',
            path: ApiPath.interviewComplete(id),
            isAuth: false,
            payload: {},
        });
    }

    failure(
        id: string,
        payload: { code?: string; message?: string },
    ): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'POST',
            path: ApiPath.interviewFailure(id),
            isAuth: false,
            payload,
        });
    }

    initUpload(payload: {
        sessionId: string;
        inviteToken: string;
        contentType: string;
        kind?: 'recording' | 'resume';
    }): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'POST',
            path: ApiPath.interviewUpload,
            isAuth: false,
            payload,
        });
    }

    completeUpload(payload: {
        sessionId: string;
        inviteToken: string;
        key: string;
        kind?: 'recording' | 'resume';
    }): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'POST',
            path: ApiPath.interviewUploadComplete,
            isAuth: false,
            payload,
        });
    }
}

export default InterviewAPI;

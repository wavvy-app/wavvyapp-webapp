import type { IAPIResponse } from '@/utils/interfaces.util';
import type AxiosService from '../base/axios';
import { ApiPath } from '../paths';

export interface IInvitationRedeem {
    invitation: {
        id: string;
        inviteeEmail: string;
        inviteStatus: string;
        expiresAt: string;
        disclosuresAccepted: boolean;
        registration: Record<string, unknown> | null;
    };
    recruitment: {
        id: string;
        title: string;
        basicInformation?: {
            title?: string;
            roleName?: string;
            department?: string;
            location?: string;
            employmentType?: string;
            seniority?: string;
            description?: string;
            companyName?: string;
        };
    };
    disclosures: Array<{ key: string; label: string }>;
}

export interface IInvitationListItem {
    id: string;
    inviteeEmail: string;
    inviteStatus: string;
    inviteToken: string;
    expiresAt: string;
    resourceId: string;
    invitedAt?: string;
}

class InvitationAPI {
    constructor(private axiosService: AxiosService) {}

    create(payload: {
        resourceId: string;
        inviteeEmail: string;
        ttlMs?: number;
    }): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'POST',
            path: ApiPath.invitations,
            isAuth: true,
            payload,
        });
    }

    listByResource(resourceId: string): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'GET',
            path: ApiPath.invitationByResource(resourceId),
            isAuth: true,
            payload: {},
        });
    }

    revoke(id: string): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'POST',
            path: ApiPath.invitationRevoke(id),
            isAuth: true,
            payload: {},
        });
    }

    /** Candidate token — no recruiter JWT. */
    redeem(token: string): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'GET',
            path: ApiPath.invitationRedeem(token),
            isAuth: false,
            payload: {},
        });
    }

    acceptDisclosures(
        token: string,
        body: {
            whyInterview: boolean;
            responsesHandling: boolean;
            aiDoesNotDecide: boolean;
        },
    ): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'POST',
            path: ApiPath.invitationDisclosures(token),
            isAuth: false,
            payload: body,
        });
    }

    saveRegistration(
        token: string,
        body: Record<string, unknown>,
    ): Promise<IAPIResponse> {
        return this.axiosService.call({
            type: 'default',
            method: 'POST',
            path: ApiPath.invitationRegistration(token),
            isAuth: false,
            payload: body,
        });
    }
}

export default InvitationAPI;

import { useQuery } from '@tanstack/react-query';
import { WavvyAPI } from '@/api/base/config';
import type { IInvitationRedeem } from '@/api/core/invitation';

export function useInviteRedeem(token: string) {
    return useQuery({
        queryKey: ['invite-redeem', token],
        enabled: Boolean(token),
        queryFn: async () => {
            const res = await WavvyAPI.invitation.redeem(token);
            if (res.error) throw new Error(res.message || 'Invitation unavailable');
            return res.data as IInvitationRedeem;
        },
    });
}

export function companyFromRedeem(data?: IInvitationRedeem) {
    return (
        data?.recruitment.basicInformation?.companyName ||
        data?.recruitment.basicInformation?.department ||
        'Company'
    );
}

export function roleFromRedeem(data?: IInvitationRedeem) {
    return (
        data?.recruitment.basicInformation?.roleName ||
        data?.recruitment.basicInformation?.title ||
        data?.recruitment.title ||
        'Role'
    );
}

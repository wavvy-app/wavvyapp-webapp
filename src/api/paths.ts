/**
 * Backend HTTP paths (axios baseURL + path).
 * Aligned with pacepard-api / @pacepard/sdk — not browser routes.
 */

export const ApiPath = {
    // Auth
    login: '/auth/login',
    register: '/auth/register',
    activate: '/auth/activate',
    verifyEmail: '/auth/verify-email',
    verifyOtp: '/auth/verify-otp',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
    resendOtp: '/auth/resend-otp',
    token: '/auth/token',
    logout: '/auth/logout',
    loggedInUser: '/auth/user',
    continue: '/auth/continue',

    // OAuth
    oauthGoogle: '/auth/oauth/google',
    oauthGithub: '/auth/oauth/github',
    oauthCallback: '/auth/oauth/callback',

    // Users / talents
    users: '/users',
    user: '/user',
    talents: '/talents',
    updatePassword: '/users/update-password',

    // Onboarding (user resource)
    onboardUserType: '/user/onboard/user-type',
    onboardBasicInfo: '/user/onboard/basic-info',
    onboardUserInfo: '/user/onboard/user-info',
    onboardTalentInfo: '/user/onboard/talent-info',
    onboardBusinessInfo: '/user/onboard/business-info',
    onboardComplete: '/user/onboard/complete',
    onboardStatus: '/user/onboard/status',

    // Account
    account: '/account',
    profile: '/account/profile',
    security: '/account/security',
    twoFactor: '/account/security/2fa',
    sessions: '/account/sessions',
    billing: '/account/billing',
    paymentMethods: '/account/billing/payment-methods',
    invoices: '/account/billing/invoices',
    deleteAccount: '/account',

    // Billing catalog
    plans: '/plans',
    subscriptions: '/subscriptions',
    transactions: '/transactions',

    // Workspace / storage (onboarding)
    workspace: '/workspace',
    storageUpload: '/storage/upload',

    // Recruitments
    recruitments: '/recruitments',

    // Invitations (M3)
    invitations: '/invitations',
    invitationByResource: (resourceId: string) => `/invitations/resource/${resourceId}`,
    invitationById: (id: string) => `/invitations/id/${id}`,
    invitationRevoke: (id: string) => `/invitations/${id}/revoke`,
    invitationRedeem: (token: string) => `/invitations/redeem/${token}`,
    invitationDisclosures: (token: string) =>
        `/invitations/redeem/${token}/disclosures`,
    invitationRegistration: (token: string) =>
        `/invitations/redeem/${token}/registration`,

    // Interviews / storage (M3)
    interviewStart: '/interviews/start',
    interviewProgress: (id: string) => `/interviews/${id}/progress`,
    interviewComplete: (id: string) => `/interviews/${id}/complete`,
    interviewFailure: (id: string) => `/interviews/${id}/failure`,
    interviewUpload: '/storage/interview-upload',
    interviewUploadComplete: '/storage/interview-upload/complete',

    // Candidates / insight (M4–M5)
    candidates: (recruitmentId: string) => `/recruitments/${recruitmentId}/candidates`,
    compareCandidates: (recruitmentId: string) =>
        `/recruitments/${recruitmentId}/compare`,
    candidate: (id: string) => `/candidates/${id}`,
    candidateNotes: (id: string) => `/candidates/${id}/notes`,
    candidateFavorite: (id: string) => `/candidates/${id}/favorite`,
    candidateStatus: (id: string) => `/candidates/${id}/status`,
    candidateMedia: (id: string, kind: 'resume' | 'recording') =>
        `/candidates/${id}/media/${kind}`,
    candidateInsight: (id: string) => `/candidates/${id}/insight`,
    candidateInsightRegenerate: (id: string) =>
        `/candidates/${id}/insight/regenerate`,
} as const;

export type ApiPathKey = keyof typeof ApiPath;

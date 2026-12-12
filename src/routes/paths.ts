/** Browser / React Router paths for the Wavvy recruiter app. */

const AppURL = import.meta.env.VITE_APP_URL ?? '';

export const RouteURL = {
    // Root
    home: '/',

    // Authentication
    login: '/login',
    logout: '/logout',
    register: '/register',
    registerRole: '/register/role',
    activateAccount: '/activate-account',
    verify: '/verify',
    verifyEmail: '/verify-email',
    verifyOtp: '/verify-otp',
    forgotPassword: '/forgot-password',
    resetPassword: '/reset-password',
    resetPasswordSuccess: '/reset-password/success',
    continue: '/continue',

    // OAuth
    oauthGoogle: '/oauth/google',
    oauthGithub: '/oauth/github',
    oauthCallback: '/oauth/callback',

    // Plans & Subscription
    plans: '/plans',
    payment: '/payment',

    // Onboarding (Full 5-step flow)
    onboarding: '/onboarding',
    onboardingWelcome: '/onboarding/welcome',
    onboardingCompanyProfile: '/onboarding/company-profile',
    onboardingConnectAts: '/onboarding/connect-ats',
    onboardingInviteTeam: '/onboarding/invite-team',
    onboardingComplete: '/onboarding/complete',
    onboardingBasicInfo: '/onboarding/basic-info',
    onboardingUserInfo: '/onboarding/user-info',
    onboardingBusinessInfo: '/onboarding/business-info',
    onboardingCreateWorkspace: '/onboarding/create-workspace',
    onboardingInviteTeammates: '/onboarding/invite-teammates',

    // Product shell (Figma-aligned)
    dashboard: '/dashboard',
    recruitments: '/recruitments',
    recruitmentNew: '/recruitments/new',
    recruitmentCreateJob: (id: string) => `/recruitments/${id}/create/job-information`,
    recruitmentCreateCriteria: (id: string) => `/recruitments/${id}/create/evaluation-criteria`,
    recruitmentCreateConfig: (id: string) => `/recruitments/${id}/create/interview-config`,
    recruitmentCreateQuestions: (id: string) => `/recruitments/${id}/create/ai-interview`,
    recruitmentCreateReview: (id: string) => `/recruitments/${id}/create/review`,
    recruitmentPublished: (id: string) => `/recruitments/${id}/published`,
    recruitmentOverview: (id: string) => `/recruitments/${id}/overview`,
    recruitmentCandidates: (id: string) => `/recruitments/${id}/candidates`,
    recruitmentCandidate: (recruitmentId: string, candidateId: string) =>
        `/recruitments/${recruitmentId}/candidates/${candidateId}`,
    recruitmentCompare: (id: string) => `/recruitments/${id}/compare`,
    recruitmentQuestions: (id: string) => `/recruitments/${id}/questions`,
    recruitmentAnalytics: (id: string) => `/recruitments/${id}/analytics`,
    recruitmentSettings: (id: string) => `/recruitments/${id}/settings`,
    clientNew: '/clients/new',
    settings: '/settings',

    // Candidate interview (invitation-scoped; not DashboardLayout)
    interviewInvite: (token: string) => `/i/${token}`,
    interviewWelcome: (token: string) => `/i/${token}/welcome`,
    interviewRegistration: (token: string) => `/i/${token}/registration`,
    interviewSetup: (token: string) => `/i/${token}/setup`,
    interviewPractice: (token: string) => `/i/${token}/practice`,
    interviewRecording: (token: string) => `/i/${token}/interview`,
    interviewProcessing: (token: string) => `/i/${token}/processing`,
    interviewComplete: (token: string) => `/i/${token}/complete`,
    interviewError: (token: string) => `/i/${token}/error`,

    // Post-login landing (auth/onboarding redirects resolve here)
    myAccount: '/dashboard',
    profile: '/settings/profile',
    profileEdit: '/settings/profile/edit',
    security: '/settings/security',
    changePassword: '/settings/security/password',
    twoFactor: '/settings/security/2fa',
    sessions: '/settings/sessions',
    billing: '/settings/billing',
    subscriptions: '/settings/billing/subscriptions',
    paymentMethods: '/settings/billing/payment-methods',
    invoices: '/settings/billing/invoices',
    deleteAccount: '/settings/delete',

    // Absolute callbacks (when a full URL is required)
    regCallback: `${AppURL}/verify`,
    subCallback: `${AppURL}/settings/billing`,
};

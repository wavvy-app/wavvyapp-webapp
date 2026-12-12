import type { IRoute } from '@/utils/interfaces.util';
import { RouteURL } from './paths';
import {
    OnboardingComplete,
    OnboardingWelcome,
} from '@/app/onboarding/OnboardingModals';
import CompanyProfile from '@/app/onboarding/CompanyProfile';
import ConnectAts from '@/app/onboarding/ConnectAts';
import InviteTeam from '@/app/onboarding/InviteTeam';
import { Navigate } from 'react-router-dom';

/**
 * Full 5-step Figma onboarding flow:
 * 1. Welcome (18:5179)
 * 2. Company Profile (18:5246)
 * 3. Connect ATS (18:5354)
 * 4. Invite Team (18:5487)
 * 5. Complete (18:5601)
 */
const onboardingRoutes: Array<IRoute> = [
    {
        name: 'onboarding',
        path: RouteURL.onboarding,
        element: <Navigate to={RouteURL.onboardingWelcome} replace />,
    },
    {
        name: 'onboarding-welcome',
        path: RouteURL.onboardingWelcome,
        element: <OnboardingWelcome />,
    },
    {
        name: 'onboarding-company-profile',
        path: RouteURL.onboardingCompanyProfile,
        element: <CompanyProfile />,
    },
    {
        name: 'onboarding-connect-ats',
        path: RouteURL.onboardingConnectAts,
        element: <ConnectAts />,
    },
    {
        name: 'onboarding-invite-team',
        path: RouteURL.onboardingInviteTeam,
        element: <InviteTeam />,
    },
    {
        name: 'onboarding-complete',
        path: RouteURL.onboardingComplete,
        element: <OnboardingComplete />,
    },
    {
        name: 'onboard-basic-user',
        path: RouteURL.onboardingBasicInfo,
        element: <Navigate to={RouteURL.onboardingWelcome} replace />,
    },
    {
        name: 'onboard-user-info',
        path: RouteURL.onboardingUserInfo,
        element: <Navigate to={RouteURL.onboardingComplete} replace />,
    },
    {
        name: 'onboard-business-info',
        path: RouteURL.onboardingBusinessInfo,
        element: <Navigate to={RouteURL.onboardingComplete} replace />,
    },
    {
        name: 'onboard-create-workspace',
        path: RouteURL.onboardingCreateWorkspace,
        element: <Navigate to={RouteURL.onboardingComplete} replace />,
    },
    {
        name: 'onboard-invite-teammates',
        path: RouteURL.onboardingInviteTeammates,
        element: <Navigate to={RouteURL.onboardingComplete} replace />,
    },
];

export default onboardingRoutes;

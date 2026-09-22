import type { IRoute } from '@/utils/interfaces.util';
import { RouteURL } from './paths';
import {
    OnboardingComplete,
    OnboardingWelcome,
} from '@/app/onboarding/OnboardingModals';
import { Navigate } from 'react-router-dom';

/**
 * MLP onboarding: welcome → complete (skip CONFLICT ATS + open EVALUATE company/team).
 * Legacy Troott-style steps redirect into the Figma MLP path.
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

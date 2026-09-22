import { RouteURL } from '@/routes/paths';

/**
 * Maps onboarding step/status to routes.
 * MLP path: welcome → complete → dashboard (skips CONFLICT ATS / open EVALUATE steps).
 */
export function getOnboardingRoute(
    step: number,
    status: string,
    _userType?: string,
): string {
    if (status === 'completed') {
        return RouteURL.dashboard;
    }

    if (step <= 0 || status === 'not-started') {
        return RouteURL.onboardingWelcome;
    }

    return RouteURL.onboardingComplete;
}

export function getNextOnboardingRoute(
    currentStep: number,
    userType?: string,
): string {
    return getOnboardingRoute(currentStep + 1, 'in-progress', userType);
}

export function getPreviousOnboardingRoute(
    currentStep: number,
    userType?: string,
): string | null {
    if (currentStep <= 0) {
        return null;
    }
    return getOnboardingRoute(currentStep - 1, 'in-progress', userType);
}

import type { IRoute } from '@/utils/interfaces.util';
import { Navigate } from 'react-router-dom';
import { RouteURL } from './paths';
import DashboardLayout from '@/components/layouts/dashboard-layout';
import Dashboard from '@/app/dashboard/Dashboard';
import RecruitmentsList from '@/app/recruitments/RecruitmentsList';
import RecruitmentNew from '@/app/recruitments/RecruitmentNew';
import CreateStep1 from '@/app/recruitments/create/Step1JobInformation';
import CreateStep2 from '@/app/recruitments/create/Step2EvaluationCriteria';
import CreateStep3Config from '@/app/recruitments/create/Step3InterviewConfig';
import CreateStep3Questions from '@/app/recruitments/create/Step4AiInterview';
import CreateStep4Review from '@/app/recruitments/create/Step5ReviewPublish';
import PublishedConfirmation from '@/app/recruitments/create/PublishedConfirmation';
import HubOverview from '@/app/recruitments/hub/Overview';
import HubCandidates from '@/app/recruitments/hub/Candidates';
import HubQuestions from '@/app/recruitments/hub/Questions';
import HubAnalytics from '@/app/recruitments/hub/Analytics';
import HubSettings from '@/app/recruitments/hub/Settings';
import CandidateProfilePage from '@/app/recruitments/hub/CandidateProfile';
import CandidateComparePage from '@/app/recruitments/hub/CandidateCompare';
import AccountSettings from '@/app/accounts/AccountSettings';
import Security from '@/app/accounts/Security';
import Billing from '@/app/accounts/Billing';
import AddNewClient from '@/app/clients/AddNewClient';
import ErrorPage from '@/app/Error';

const recruitmentRoutes: Array<IRoute> = [
    {
        name: 'app-shell',
        path: '/',
        element: <DashboardLayout />,
        children: [
            {
                name: 'home-redirect',
                index: true,
                element: <Navigate to={RouteURL.dashboard} replace />,
            },
            {
                name: 'dashboard',
                path: 'dashboard',
                element: <Dashboard />,
            },
            {
                name: 'recruitments',
                path: 'recruitments',
                element: <RecruitmentsList />,
            },
            {
                name: 'recruitment-new',
                path: 'recruitments/new',
                element: <RecruitmentNew />,
            },
            {
                name: 'recruitment-create-job',
                path: 'recruitments/:id/create/job-information',
                element: <CreateStep1 />,
            },
            {
                name: 'recruitment-create-criteria',
                path: 'recruitments/:id/create/evaluation-criteria',
                element: <CreateStep2 />,
            },
            {
                name: 'recruitment-create-config',
                path: 'recruitments/:id/create/interview-config',
                element: <CreateStep3Config />,
            },
            {
                name: 'recruitment-create-questions',
                path: 'recruitments/:id/create/ai-interview',
                element: <CreateStep3Questions />,
            },
            {
                name: 'recruitment-create-review',
                path: 'recruitments/:id/create/review',
                element: <CreateStep4Review />,
            },
            {
                name: 'recruitment-published',
                path: 'recruitments/:id/published',
                element: <PublishedConfirmation />,
            },
            {
                name: 'recruitment-overview',
                path: 'recruitments/:id/overview',
                element: <HubOverview />,
            },
            {
                name: 'recruitment-hub-index',
                path: 'recruitments/:id',
                element: <Navigate to="overview" replace />,
            },
            {
                name: 'recruitment-candidates',
                path: 'recruitments/:id/candidates',
                element: <HubCandidates />,
            },
            {
                name: 'recruitment-candidate',
                path: 'recruitments/:id/candidates/:candidateId',
                element: <CandidateProfilePage />,
            },
            {
                name: 'recruitment-compare',
                path: 'recruitments/:id/compare',
                element: <CandidateComparePage />,
            },
            {
                name: 'recruitment-questions',
                path: 'recruitments/:id/questions',
                element: <HubQuestions />,
            },
            {
                name: 'recruitment-analytics',
                path: 'recruitments/:id/analytics',
                element: <HubAnalytics />,
            },
            {
                name: 'recruitment-settings',
                path: 'recruitments/:id/settings',
                element: <HubSettings />,
            },
            {
                name: 'client-new',
                path: 'clients/new',
                element: <AddNewClient />,
            },
            {
                name: 'settings',
                path: 'settings',
                element: <AccountSettings />,
            },
            {
                name: 'settings-profile',
                path: 'settings/profile',
                element: <AccountSettings />,
            },
            {
                name: 'settings-security',
                path: 'settings/security',
                element: <Security />,
            },
            {
                name: 'settings-billing',
                path: 'settings/billing',
                element: <Billing />,
            },
            {
                name: 'my-account-redirect',
                path: 'my-account',
                element: <Navigate to={RouteURL.dashboard} replace />,
            },
            {
                name: 'my-account-profile-redirect',
                path: 'my-account/profile',
                element: <Navigate to={RouteURL.profile} replace />,
            },
            {
                name: 'my-account-security-redirect',
                path: 'my-account/security',
                element: <Navigate to={RouteURL.security} replace />,
            },
            {
                name: 'my-account-billing-redirect',
                path: 'my-account/billing',
                element: <Navigate to={RouteURL.billing} replace />,
            },
            {
                name: 'shell-splat',
                path: '*',
                element: <ErrorPage />,
            },
        ],
    },
];

export default recruitmentRoutes;

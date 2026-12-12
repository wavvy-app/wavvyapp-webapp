import type { IRoute } from '@/utils/interfaces.util';
import CandidateLayout from '@/components/layouts/candidate-layout';
import InterviewInvitation from '@/app/interview/Invitation';
import InterviewWelcome from '@/app/interview/Welcome';
import InterviewRegistration from '@/app/interview/Registration';
import InterviewSetup from '@/app/interview/Setup';
import InterviewPractice from '@/app/interview/Practice';
import InterviewRecording from '@/app/interview/Recording';
import InterviewProcessing from '@/app/interview/Processing';
import InterviewComplete from '@/app/interview/Complete';
import InterviewError from '@/app/interview/ConnectionError';

/** Invitation-scoped candidate interview — no DashboardLayout / no recruiter JWT. */
const interviewRoutes: Array<IRoute> = [
    {
        name: 'candidate-interview',
        path: '/i/:token',
        element: <CandidateLayout />,
        children: [
            {
                name: 'interview-invitation',
                index: true,
                element: <InterviewInvitation />,
            },
            {
                name: 'interview-welcome',
                path: 'welcome',
                element: <InterviewWelcome />,
            },
            {
                name: 'interview-registration',
                path: 'registration',
                element: <InterviewRegistration />,
            },
            {
                name: 'interview-setup',
                path: 'setup',
                element: <InterviewSetup />,
            },
            {
                name: 'interview-practice',
                path: 'practice',
                element: <InterviewPractice />,
            },
            {
                name: 'interview-recording',
                path: 'interview',
                element: <InterviewRecording />,
            },
            {
                name: 'interview-processing',
                path: 'processing',
                element: <InterviewProcessing />,
            },
            {
                name: 'interview-complete',
                path: 'complete',
                element: <InterviewComplete />,
            },
            {
                name: 'interview-error',
                path: 'error',
                element: <InterviewError />,
            },
        ],
    },
];

export default interviewRoutes;

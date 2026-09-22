import type { IRoute } from '@/utils/interfaces.util';
import { RouteURL } from './paths';
import Login from '@/app/auth/Login';
import Register from '@/app/auth/Register';
import RegisterRole from '@/app/auth/RegisterRole';
import ActivateAccount from '@/app/auth/ActivateAccount';
import ForgotPassword from '@/app/auth/ForgotPassword';
import ResetPassword from '@/app/auth/ResetPassword';
import PasswordResetSent from '@/app/auth/PasswordResetSent';
import Verification from '@/app/auth/Verification';

/** Auth-only routes. Authenticated shell lives in recruitment.route.tsx. */
const accountRoutes: Array<IRoute> = [
    {
        name: 'register',
        path: RouteURL.register,
        element: <Register />,
    },
    {
        name: 'register-role',
        path: RouteURL.registerRole,
        element: <RegisterRole />,
    },
    {
        name: 'login',
        path: RouteURL.login,
        element: <Login />,
    },
    {
        name: 'verify-otp',
        path: RouteURL.verifyOtp,
        element: <Verification />,
    },
    {
        name: 'activate-account',
        path: RouteURL.activateAccount,
        element: <ActivateAccount />,
    },
    {
        name: 'forgot-password',
        path: RouteURL.forgotPassword,
        element: <ForgotPassword />,
    },
    {
        name: 'reset-password-success',
        path: RouteURL.resetPasswordSuccess,
        element: <PasswordResetSent />,
    },
    {
        name: 'reset-password',
        path: RouteURL.resetPassword,
        element: <ResetPassword />,
    },
];

export default accountRoutes;

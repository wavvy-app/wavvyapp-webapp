import * as z from 'zod';

const emailSchema = z.string().email('Enter a valid work email');

const strongPasswordSchema = z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must include at least 1 uppercase letter')
    .regex(/[0-9]/, 'Must include at least 1 number')
    .regex(/[^A-Za-z0-9]/, 'Must include at least 1 special symbol');

const otpSchema = z.string().length(6).regex(/^\d+$/);

export const loginSchema = z.object({
    email: emailSchema,
    password: z.string().min(1, 'Password is required'),
    rememberMe: z.boolean().optional(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const registerStep1Schema = z
    .object({
        fullName: z.string().min(2, 'Full name is required'),
        email: emailSchema,
        password: strongPasswordSchema,
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ['confirmPassword'],
    });

export type RegisterStep1Values = z.infer<typeof registerStep1Schema>;

export const registerRoleSchema = z.object({
    role: z.enum(['in-house', 'hr-manager', 'staffing-agency', 'freelance']),
});

export type RegisterRoleValues = z.infer<typeof registerRoleSchema>;

/** @deprecated Prefer registerStep1Schema — kept for activate/OTP flows that only need email/password shape */
export const registerSchema = z.object({
    email: emailSchema,
    password: strongPasswordSchema,
});

export type RegisterFormValues = z.infer<typeof registerSchema>;

export const verifyOtpSchema = z.object({
    otp: otpSchema,
});

export type VerifyOtpFormValues = z.infer<typeof verifyOtpSchema>;

export const forgotPasswordSchema = z.object({
    email: emailSchema,
});

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
    .object({
        newPassword: strongPasswordSchema,
        confirmPassword: z.string(),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: "Passwords don't match",
        path: ['confirmPassword'],
    });

export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { WavvyAPI } from '@/api/base/config';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { cn } from '@/lib/cn';
import useContextType from '@/context/useContextType';
import useAuth from '@/hooks/app/useAuth';
import { DeleteAccountModal } from '@/app/accounts/DeleteAccountModal';

type SettingsTab = 'profile' | 'security' | 'notifications' | 'billing';

/** Figma `hifi-account-settings` 18:5698 — Billing group CONFLICT as MLP (shown read-only). */
export default function AccountSettings() {
    const { userContext } = useContextType();
    const { logout } = useAuth({ enableSessionEffect: false });
    const queryClient = useQueryClient();
    const user = userContext?.user;
    const [tab, setTab] = useState<SettingsTab>('profile');
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [deleteOpen, setDeleteOpen] = useState(false);

    const { data: profile } = useQuery({
        queryKey: ['account-profile'],
        queryFn: async () => {
            const res = await WavvyAPI.account.getProfile();
            if (res.error) throw new Error(res.message || 'Failed');
            return res.data as {
                firstName?: string;
                lastName?: string;
                email?: string;
                userType?: string;
            };
        },
    });

    useEffect(() => {
        const first = profile?.firstName || user?.firstName || '';
        const last = profile?.lastName || user?.lastName || '';
        setFullName(`${first} ${last}`.trim());
        setEmail(profile?.email || user?.email || '');
    }, [profile, user]);

    const saveProfile = useMutation({
        mutationFn: async () => {
            const [firstName, ...rest] = fullName.trim().split(/\s+/);
            const lastName = rest.join(' ');
            const res = await WavvyAPI.account.updateProfile({
                firstName: firstName || '',
                lastName: lastName || '',
                email,
            } as never);
            if (res.error) throw new Error(res.message || 'Failed');
            return res.data;
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['account-profile'] });
            toast.success('Changes saved');
        },
        onError: (e: Error) => toast.error(e.message),
    });

    const changePassword = useMutation({
        mutationFn: async () => {
            if (newPassword !== confirmPassword) {
                throw new Error('New passwords do not match');
            }
            const res = await WavvyAPI.account.changePassword({
                currentPassword,
                newPassword,
            } as never);
            if (res.error) throw new Error(res.message || 'Failed');
            return res.data;
        },
        onSuccess: () => {
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
            toast.success('Password updated');
        },
        onError: (e: Error) => toast.error(e.message),
    });

    const tabs: Array<{ key: SettingsTab; label: string }> = [
        { key: 'profile', label: 'Profile Settings' },
        { key: 'security', label: 'Security & 2FA' },
        { key: 'notifications', label: 'Notification Prefs' },
        { key: 'billing', label: 'Billing & Plans' },
    ];

    return (
        <div className="mx-auto w-full max-w-5xl">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-[26px] font-extrabold text-ink">Account Settings</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage your recruiter credentials, pipeline preferences, and system alerts
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        className="rounded-[99px] font-bold"
                        onClick={() => {
                            const first = profile?.firstName || user?.firstName || '';
                            const last = profile?.lastName || user?.lastName || '';
                            setFullName(`${first} ${last}`.trim());
                            setEmail(profile?.email || user?.email || '');
                        }}
                    >
                        Discard Changes
                    </Button>
                    <Button
                        className="rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                        loading={saveProfile.isPending}
                        onClick={() => saveProfile.mutate()}
                    >
                        Save Changes
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
                <nav className="flex flex-col gap-1">
                    {tabs.map((t) => (
                        <button
                            key={t.key}
                            type="button"
                            onClick={() => setTab(t.key)}
                            className={cn(
                                'rounded-[99px] px-4 py-2.5 text-left text-[13px] transition-colors',
                                tab === t.key
                                    ? 'bg-[var(--wavvy-brand-tint)] font-bold text-ink'
                                    : 'font-medium text-muted-foreground hover:text-ink',
                            )}
                        >
                            {t.label}
                        </button>
                    ))}
                </nav>

                <div className="rounded-2xl border border-[var(--wavvy-hairline)] bg-white p-6">
                    {tab === 'profile' ? (
                        <div className="space-y-5">
                            <h2 className="text-base font-bold text-ink">Profile Information</h2>
                            <div className="flex items-center gap-4">
                                <div className="flex size-16 items-center justify-center rounded-full bg-[var(--wavvy-brand-tint)] text-lg font-bold text-[var(--wavvy-brand-deep)]">
                                    {(fullName || 'R').charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="rounded-[99px] text-xs font-bold"
                                        onClick={() =>
                                            toast.message('Avatar upload is not wired yet')
                                        }
                                    >
                                        Upload New Avatar
                                    </Button>
                                    <p className="mt-1 text-[11px] text-muted-foreground">
                                        JPG, GIF or PNG. Max size of 800K
                                    </p>
                                </div>
                            </div>
                            <label className="block space-y-1.5">
                                <span className="text-[13px] font-bold text-ink">Full Name</span>
                                <Input
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    className="h-10 rounded-xl border-[var(--wavvy-hairline)]"
                                />
                            </label>
                            <label className="block space-y-1.5">
                                <span className="text-[13px] font-bold text-ink">Email Address</span>
                                <Input
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="h-10 rounded-xl border-[var(--wavvy-hairline)]"
                                />
                            </label>
                            <div>
                                <p className="text-[13px] font-bold text-ink">
                                    Current Workspace Role
                                </p>
                                <p className="mt-1 text-sm text-muted-foreground">Lead Recruiter</p>
                                <p className="mt-1 text-[11px] text-muted-foreground">
                                    Workspace roles can only be adjusted by workspace administrators.
                                </p>
                            </div>
                        </div>
                    ) : null}

                    {tab === 'security' ? (
                        <div className="space-y-5">
                            <h2 className="text-base font-bold text-ink">Security & Authentication</h2>
                            <label className="block space-y-1.5">
                                <span className="text-[13px] font-bold text-ink">
                                    Current Password
                                </span>
                                <Input
                                    type="password"
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    className="h-10 rounded-xl border-[var(--wavvy-hairline)]"
                                />
                            </label>
                            <label className="block space-y-1.5">
                                <span className="text-[13px] font-bold text-ink">New Password</span>
                                <Input
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="h-10 rounded-xl border-[var(--wavvy-hairline)]"
                                />
                            </label>
                            <label className="block space-y-1.5">
                                <span className="text-[13px] font-bold text-ink">
                                    Confirm New Password
                                </span>
                                <Input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="h-10 rounded-xl border-[var(--wavvy-hairline)]"
                                />
                            </label>
                            <Button
                                className="rounded-[99px] font-bold text-[var(--wavvy-ink)]"
                                loading={changePassword.isPending}
                                onClick={() => changePassword.mutate()}
                            >
                                Update Password
                            </Button>
                        </div>
                    ) : null}

                    {tab === 'notifications' ? (
                        <div className="space-y-3">
                            <h2 className="text-base font-bold text-ink">Notification Prefs</h2>
                            <p className="text-sm text-muted-foreground">
                                Product notification inventory is still EVALUATE (EQ Q39). Recruitment
                                settings notify-on-complete remains the honest MLP write path.
                            </p>
                        </div>
                    ) : null}

                    {tab === 'billing' ? (
                        <div className="space-y-3">
                            <h2 className="text-base font-bold text-ink">Billing & Plans</h2>
                            <p className="text-sm text-muted-foreground">
                                Billing & Plans is CONFLICT as MLP. No plan purchase or payment flow
                                ships here.
                            </p>
                            <Button
                                variant="outline"
                                className="rounded-[99px] font-bold text-red-700"
                                onClick={() => setDeleteOpen(true)}
                            >
                                Delete Account
                            </Button>
                        </div>
                    ) : null}
                </div>
            </div>

            <DeleteAccountModal
                open={deleteOpen}
                onOpenChange={setDeleteOpen}
                onDeleted={() => void logout()}
            />
        </div>
    );
}

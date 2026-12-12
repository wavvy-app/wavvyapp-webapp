import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { TriangleAlert } from 'lucide-react';
import { toast } from 'sonner';
import { WavvyAPI } from '@/api/base/config';
import { Input } from '@/components/ui/Input';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/AlertDialog';

const CONFIRM_PHRASE = 'DELETE';

type DeleteAccountModalProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onDeleted?: () => void;
};

export function DeleteAccountModal({ open, onOpenChange, onDeleted }: DeleteAccountModalProps) {
    const [phrase, setPhrase] = useState('');
    const [password, setPassword] = useState('');

    const phraseOk = phrase.trim().toUpperCase() === CONFIRM_PHRASE;

    const deleteAccount = useMutation({
        mutationFn: async () => {
            const res = await WavvyAPI.account.deleteAccount({
                password,
                confirmation: phrase.trim(),
            });
            if (res.error) throw new Error(res.message || 'Could not delete account');
            return res.data;
        },
        onSuccess: () => {
            setPhrase('');
            setPassword('');
            onOpenChange(false);
            toast.success('Account deleted');
            onDeleted?.();
        },
        onError: (e: Error) => toast.error(e.message),
    });

    const handleOpenChange = (next: boolean) => {
        if (deleteAccount.isPending) return;
        if (!next) {
            setPhrase('');
            setPassword('');
        }
        onOpenChange(next);
    };

    return (
        <AlertDialog open={open} onOpenChange={handleOpenChange}>
            <AlertDialogContent className="max-w-md rounded-2xl">
                <AlertDialogHeader>
                    <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-red-50 sm:mx-0">
                        <TriangleAlert className="size-6 text-red-600" aria-hidden />
                    </div>
                    <AlertDialogTitle className="text-xl font-extrabold text-ink">
                        Delete account?
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-sm text-muted-foreground">
                        This permanently removes your account, profile, and workspace access. This
                        action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <div className="space-y-4">
                    <label className="block space-y-1.5">
                        <span className="text-[13px] font-bold text-ink">
                            Type <span className="text-red-600">{CONFIRM_PHRASE}</span> to confirm
                        </span>
                        <Input
                            value={phrase}
                            onChange={(e) => setPhrase(e.target.value)}
                            placeholder={CONFIRM_PHRASE}
                            autoComplete="off"
                            className="h-10 rounded-xl border-[var(--wavvy-hairline)]"
                            disabled={deleteAccount.isPending}
                        />
                    </label>
                    <label className="block space-y-1.5">
                        <span className="text-[13px] font-bold text-ink">Password</span>
                        <Input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            className="h-10 rounded-xl border-[var(--wavvy-hairline)]"
                            disabled={deleteAccount.isPending}
                        />
                    </label>
                </div>

                <AlertDialogFooter>
                    <AlertDialogCancel
                        className="rounded-[99px] font-bold"
                        disabled={deleteAccount.isPending}
                    >
                        Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction
                        className="rounded-[99px] bg-destructive font-bold text-destructive-foreground hover:bg-destructive/90"
                        disabled={!phraseOk || !password || deleteAccount.isPending}
                        onClick={(e) => {
                            e.preventDefault();
                            deleteAccount.mutate();
                        }}
                    >
                        {deleteAccount.isPending ? 'Deleting…' : 'Delete Account'}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}

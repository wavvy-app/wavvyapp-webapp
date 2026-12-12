import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Trash2 } from 'lucide-react';
import { RouteURL } from '@/routes/paths';
import { OnboardingChrome, OnboardingScrim, OnboardingStepShell } from './OnboardingModals';

interface TeamMember {
    id: string;
    email: string;
    role: string;
}

/** Seed rows measured from Figma 18:5487 (emails + roles verbatim). */
const SEED_MEMBERS: TeamMember[] = [
    { id: '1', email: 'hiring.mgr@google.com', role: 'Hiring Manager' },
    { id: '2', email: 'lead.recruiter@google.com', role: 'Recruiter' },
    { id: '3', email: 'admin@google.com', role: 'Admin' },
];

const ROLE_OPTIONS = ['Hiring Manager', 'Recruiter', 'Admin', 'Viewer'];

/**
 * Figma `hifi-onboarding-invite-team` 18:5487.
 * Measured live via Talk-to-Figma channel pxepf0wl 2026-09-22.
 * Step 3 of 5 · 60% Complete · modal 560×661 r16.
 */
export default function InviteTeam(): React.ReactElement {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [members, setMembers] = useState<TeamMember[]>(SEED_MEMBERS);

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !email.includes('@')) return;
        setMembers((prev) => [
            ...prev,
            { id: String(Date.now()), email: email.trim(), role: 'Viewer' },
        ]);
        setEmail('');
    };

    const handleRemove = (id: string) => {
        setMembers((prev) => prev.filter((m) => m.id !== id));
    };

    const handleRoleChange = (id: string, role: string) => {
        setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role } : m)));
    };

    const handleContinue = () => {
        navigate(RouteURL.onboardingComplete);
    };

    const handleSkip = () => {
        navigate(RouteURL.onboardingComplete);
    };

    return (
        <div className="relative min-h-screen bg-[#f5f5f0] text-[#1a1a1a] flex items-center justify-center p-4">
            <OnboardingChrome />
            <OnboardingScrim />

            <OnboardingStepShell
                maxWidth={560}
                step={3}
                percent={60}
                barWidth={288}
                title="Invite your team"
                subtitle="Collaborate on open roles and review candidate submissions together."
                onContinue={handleContinue}
                onSkip={handleSkip}
            >
                <form onSubmit={handleAdd} className="mb-6">
                    <label className="block text-[13px] font-bold text-[#1a1a1a] mb-3">
                        Add Team Members
                    </label>
                    <div className="flex gap-2">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter email address..."
                            className="flex-1 min-w-0 h-[43px] px-4 rounded-lg bg-white border border-[#e5e5df] text-sm text-[#1a1a1a] placeholder:text-[#71717a] focus:outline-none focus:ring-2 focus:ring-[#8fae6f]"
                        />
                        <button
                            type="submit"
                            className="w-[67px] shrink-0 h-[43px] rounded-lg bg-[#dce8d0] hover:bg-[#cfe0c2] text-[#4b6a4a] font-bold text-sm transition-colors"
                        >
                            Add
                        </button>
                    </div>
                </form>

                <div>
                    <h4 className="text-xs font-bold uppercase text-[#71717a] mb-2">
                        Invited Members ({members.length})
                    </h4>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                        {members.map((member) => (
                            <div
                                key={member.id}
                                className="flex items-center justify-between gap-2 p-3 rounded-lg bg-[#f5f5f0] text-xs"
                            >
                                <span className="min-w-0">
                                    <span className="block font-bold text-[13px] text-[#1a1a1a] leading-[18px] truncate">
                                        {member.email}
                                    </span>
                                    <span className="block text-[11px] text-[#71717a] leading-[15px] mt-0.5">
                                        Invitation pending
                                    </span>
                                </span>
                                <span className="flex items-center gap-2 shrink-0">
                                    <span className="relative inline-flex items-center">
                                        <select
                                            value={member.role}
                                            onChange={(e) => handleRoleChange(member.id, e.target.value)}
                                            aria-label={`Role for ${member.email}`}
                                            className="h-7 w-auto appearance-none rounded-md bg-white border border-[#e5e5df] pl-3 pr-7 text-xs text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#8fae6f]"
                                        >
                                            {ROLE_OPTIONS.map((role) => (
                                                <option key={role} value={role}>
                                                    {role}
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown className="pointer-events-none absolute right-2 size-2.5 text-[#71717a]" />
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => handleRemove(member.id)}
                                        aria-label={`Remove ${member.email}`}
                                        className="text-[#ef4444] hover:text-[#991b1b] transition-colors p-1"
                                    >
                                        <Trash2 className="size-4" />
                                    </button>
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </OnboardingStepShell>
        </div>
    );
}

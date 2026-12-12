import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Briefcase, Crop, Layers, Leaf, Smile } from 'lucide-react';
import { RouteURL } from '@/routes/paths';
import { OnboardingChrome, OnboardingScrim, OnboardingStepShell } from './OnboardingModals';

/** Logo tile fills + glyphs measured from Figma 18:5354 (icon vectors not exposed; lucide mapping inferred). */
const ATS_PROVIDERS = [
    { id: 'greenhouse', name: 'Greenhouse', tile: '#105a3e', Icon: Leaf },
    { id: 'lever', name: 'Lever', tile: '#15171c', Icon: Crop },
    { id: 'workday', name: 'Workday', tile: '#f08f24', Icon: Briefcase },
    { id: 'bamboohr', name: 'BambooHR', tile: '#4f9034', Icon: Smile },
    { id: 'ashby', name: 'Ashby', tile: '#000000', Icon: Activity },
    { id: 'smartrecruiters', name: 'SmartRecruiters', tile: '#1b52f8', Icon: Layers },
];

const ATS_DESC = 'Sync candidates, roles, & feedback';

/**
 * Figma `hifi-onboarding-connect-ats` 18:5354 (modal-card 18:5409).
 * Measured live via Talk-to-Figma channel pxepf0wl 2026-09-22.
 * Step 2 of 5 · 40% Complete · modal 600×753 r16 · single-column 61px rows.
 */
export default function ConnectAts(): React.ReactElement {
    const navigate = useNavigate();
    const [connected, setConnected] = useState<Record<string, boolean>>({});

    const toggleConnect = (id: string) => {
        setConnected((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const handleContinue = () => {
        navigate(RouteURL.onboardingInviteTeam);
    };

    const handleSkip = () => {
        navigate(RouteURL.onboardingInviteTeam);
    };

    return (
        <div className="relative min-h-screen bg-[#f5f5f0] text-[#1a1a1a] flex items-center justify-center p-4">
            <OnboardingChrome />
            <OnboardingScrim />

            <OnboardingStepShell
                maxWidth={600}
                step={2}
                percent={40}
                barWidth={192}
                title="Connect your ATS"
                subtitle="Sync jobs and candidates directly to Wavvy to run fully synchronized evaluations."
                onContinue={handleContinue}
                onSkip={handleSkip}
            >
                <div className="space-y-2">
                    {ATS_PROVIDERS.map((provider) => {
                        const isConnected = !!connected[provider.id];
                        const { Icon } = provider;
                        return (
                            <div
                                key={provider.id}
                                className={`p-3 rounded-[10px] border transition-all flex items-center justify-between gap-3 ${
                                    isConnected
                                        ? 'bg-[#dce8d0] border-[#8fae6f]'
                                        : 'bg-white border-[#e5e5df]'
                                }`}
                            >
                                <div className="flex items-center gap-3 min-w-0">
                                    <span
                                        className="size-9 rounded-md shrink-0 flex items-center justify-center"
                                        style={{ backgroundColor: provider.tile }}
                                    >
                                        <Icon className="size-[18px] text-white" strokeWidth={2} />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-sm font-bold text-[#1a1a1a] leading-[19px]">
                                            {provider.name}
                                        </span>
                                        <span className="block text-xs text-[#71717a] leading-4 mt-0.5">
                                            {ATS_DESC}
                                        </span>
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => toggleConnect(provider.id)}
                                    className={`shrink-0 h-7 px-4 rounded-full border text-xs font-bold transition-all ${
                                        isConnected
                                            ? 'bg-[#8fae6f] border-[#8fae6f] text-[#1e1f1a]'
                                            : 'bg-white border-[#e5e5df] text-[#1a1a1a] hover:border-[#8fae6f]'
                                    }`}
                                >
                                    {isConnected ? 'Connected' : 'Connect'}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </OnboardingStepShell>
        </div>
    );
}

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RouteURL } from '@/routes/paths';
import { WavvyBrandMark } from '@/components/base/common/WavvyBrandMark';
import { Check } from 'lucide-react';

/**
 * Figma `hifi-desktop-choose-plan` 18:4893.
 * Supports both Free (Starter -> Onboarding) and Paid (Professional -> Payment) flows.
 */
export default function ChoosePlan(): React.ReactElement {
    const navigate = useNavigate();
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'annually'>('monthly');

    const handleSelectFree = () => {
        navigate(RouteURL.onboardingWelcome);
    };

    const handleSelectPaid = (plan: string) => {
        navigate(RouteURL.payment, { state: { plan, billingCycle } });
    };

    return (
        <div className="min-h-screen bg-[#f5f5f0] text-[#1a1a1a] flex flex-col font-sans">
            <header className="h-[67px] bg-white border-b border-[#e5e5df] px-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <WavvyBrandMark />
                </div>
                <div className="flex items-center gap-4">
                    <button
                        type="button"
                        onClick={() => navigate(RouteURL.login)}
                        className="text-sm font-medium text-[#71717a] hover:text-[#1a1a1a]"
                    >
                        Log in
                    </button>
                </div>
            </header>

            <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 flex flex-col items-center">
                <div className="inline-flex items-center px-3 py-1 rounded-[6px] bg-[#dce8d0] text-[#4b6a4a] text-xs font-semibold uppercase tracking-wider mb-4">
                    PLAN SELECTION
                </div>

                <h1 className="text-3xl md:text-4xl font-extrabold text-[#1a1a1a] text-center mb-3">
                    Choose Your Recruiting Plan
                </h1>
                <p className="text-[#71717a] text-sm md:text-base text-center max-w-2xl mb-8">
                    Scale asynchronously with Wavvy WISE. Choose the pipeline volume and seat allocations built to support your hiring velocity.
                </p>

                <div className="flex items-center gap-3 bg-[#e5e5df] p-1.5 rounded-full mb-12">
                    <button
                        type="button"
                        onClick={() => setBillingCycle('monthly')}
                        className={`px-5 py-1.5 rounded-full text-sm font-semibold transition-all ${
                            billingCycle === 'monthly'
                                ? 'bg-white text-[#1a1a1a] shadow-sm'
                                : 'text-[#1a1a1a] hover:text-[#1a1a1a]'
                        }`}
                    >
                        Monthly
                    </button>
                    <button
                        type="button"
                        onClick={() => setBillingCycle('annually')}
                        className={`px-5 py-1.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
                            billingCycle === 'annually'
                                ? 'bg-white text-[#1a1a1a] shadow-sm'
                                : 'text-[#1a1a1a] hover:text-[#1a1a1a]'
                        }`}
                    >
                        <span>Annually</span>
                        <span className="bg-[#8fae6f] text-[#1e1f1a] text-[10px] font-extrabold px-1.5 py-0.5 rounded">
                            SAVE 20%
                        </span>
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full items-stretch max-w-5xl">
                    <div className="bg-white border border-[#e5e5df] rounded-2xl p-7 flex flex-col justify-between hover:border-[#8fae6f]/50 transition-all">
                        <div>
                            <div className="mb-4">
                                <h3 className="text-xl font-bold text-[#1a1a1a]">Starter</h3>
                                <p className="text-xs text-[#71717a] mt-1">For individual freelance hiring scouts</p>
                            </div>

                            <div className="flex items-baseline gap-1.5 my-6">
                                <span className="text-4xl font-extrabold text-[#1a1a1a]">Free</span>
                                <span className="text-sm text-[#71717a]">/ forever</span>
                            </div>

                            <div className="h-px bg-[#e5e5df] my-6" />

                            <ul className="space-y-3.5 mb-8">
                                <li className="flex items-center gap-2.5 text-xs text-[#1a1a1a]">
                                    <Check className="w-4 h-4 text-[#8fae6f] shrink-0" />
                                    <span>1 Active job post</span>
                                </li>
                                <li className="flex items-center gap-2.5 text-xs text-[#1a1a1a]">
                                    <Check className="w-4 h-4 text-[#8fae6f] shrink-0" />
                                    <span>Basic AI profile screening</span>
                                </li>
                                <li className="flex items-center gap-2.5 text-xs text-[#1a1a1a]">
                                    <Check className="w-4 h-4 text-[#8fae6f] shrink-0" />
                                    <span>1 Recruiter seat</span>
                                </li>
                            </ul>
                        </div>

                        <button
                            type="button"
                            onClick={handleSelectFree}
                            className="w-full h-[43px] px-4 rounded-lg border border-[#e5e5df] bg-[#f5f5f0] text-sm font-bold text-[#1a1a1a] hover:bg-[#e5e5df] transition-colors"
                        >
                            Select Basic Plan
                        </button>
                    </div>

                    <div className="bg-white border-2 border-[#8fae6f] rounded-2xl p-7 flex flex-col justify-between relative shadow-sm scale-105 z-10">
                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#8fae6f] text-[#1e1f1a] text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                            POPULAR
                        </div>

                        <div>
                            <div className="mb-4">
                                <h3 className="text-xl font-bold text-[#1a1a1a]">Professional</h3>
                                <p className="text-xs text-[#71717a] mt-1">For scale recruitment operations</p>
                            </div>

                            <div className="flex items-baseline gap-1.5 my-6">
                                <span className="text-4xl font-extrabold text-[#1a1a1a]">
                                    {billingCycle === 'monthly' ? '$49' : '$39'}
                                </span>
                                <span className="text-sm text-[#71717a]">/ month</span>
                            </div>

                            <div className="h-px bg-[#e5e5df] my-6" />

                            <ul className="space-y-3.5 mb-8">
                                <li className="flex items-center gap-2.5 text-xs text-[#1a1a1a]">
                                    <Check className="w-4 h-4 text-[#8fae6f] shrink-0" />
                                    <span>5 Active job posts</span>
                                </li>
                                <li className="flex items-center gap-2.5 text-xs text-[#1a1a1a]">
                                    <Check className="w-4 h-4 text-[#8fae6f] shrink-0" />
                                    <span>Advanced AI screening & triage</span>
                                </li>
                                <li className="flex items-center gap-2.5 text-xs text-[#1a1a1a]">
                                    <Check className="w-4 h-4 text-[#8fae6f] shrink-0" />
                                    <span>5 Recruiter seats</span>
                                </li>
                                <li className="flex items-center gap-2.5 text-xs text-[#1a1a1a]">
                                    <Check className="w-4 h-4 text-[#8fae6f] shrink-0" />
                                    <span>Priority standard support</span>
                                </li>
                            </ul>
                        </div>

                        <button
                            type="button"
                            onClick={() => handleSelectPaid('Professional')}
                            className="w-full h-[43px] px-4 rounded-lg bg-[#8fae6f] text-sm font-bold text-[#1e1f1a] hover:bg-[#7e9d5e] transition-colors shadow-sm"
                        >
                            Select Professional
                        </button>
                    </div>

                    <div className="bg-white border border-[#e5e5df] rounded-2xl p-7 flex flex-col justify-between hover:border-[#8fae6f]/50 transition-all">
                        <div>
                            <div className="mb-4">
                                <h3 className="text-xl font-bold text-[#1a1a1a]">Enterprise</h3>
                                <p className="text-xs text-[#71717a] mt-1">For global agency platforms</p>
                            </div>

                            <div className="flex items-baseline gap-1.5 my-6">
                                <span className="text-4xl font-extrabold text-[#1a1a1a]">
                                    {billingCycle === 'monthly' ? '$149' : '$119'}
                                </span>
                                <span className="text-sm text-[#71717a]">/ month</span>
                            </div>

                            <div className="h-px bg-[#e5e5df] my-6" />

                            <ul className="space-y-3.5 mb-8">
                                <li className="flex items-center gap-2.5 text-xs text-[#1a1a1a]">
                                    <Check className="w-4 h-4 text-[#8fae6f] shrink-0" />
                                    <span>Unlimited active job posts</span>
                                </li>
                                <li className="flex items-center gap-2.5 text-xs text-[#1a1a1a]">
                                    <Check className="w-4 h-4 text-[#8fae6f] shrink-0" />
                                    <span>Custom AI assessment models</span>
                                </li>
                                <li className="flex items-center gap-2.5 text-xs text-[#1a1a1a]">
                                    <Check className="w-4 h-4 text-[#8fae6f] shrink-0" />
                                    <span>Unlimited recruiter seats</span>
                                </li>
                                <li className="flex items-center gap-2.5 text-xs text-[#1a1a1a]">
                                    <Check className="w-4 h-4 text-[#8fae6f] shrink-0" />
                                    <span>Dedicated account support Manager</span>
                                </li>
                            </ul>
                        </div>

                        <button
                            type="button"
                            onClick={() => handleSelectPaid('Enterprise')}
                            className="w-full h-[43px] px-4 rounded-lg border border-[#e5e5df] bg-[#f5f5f0] text-sm font-bold text-[#1a1a1a] hover:bg-[#e5e5df] transition-colors"
                        >
                            Contact Enterprise
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}

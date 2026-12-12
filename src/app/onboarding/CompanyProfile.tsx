import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Image as ImageIcon } from 'lucide-react';
import { RouteURL } from '@/routes/paths';
import { OnboardingChrome, OnboardingScrim, OnboardingStepShell } from './OnboardingModals';

/**
 * Figma `hifi-onboarding-company-profile` 18:5246.
 * Measured live via Talk-to-Figma channel pxepf0wl 2026-09-22.
 * Step 1 of 5 · 20% Complete · modal 560×737 r16.
 * Field order + "(Optional)" + logo row + "2MB" copy verbatim from Figma.
 */
export default function CompanyProfile(): React.ReactElement {
    const navigate = useNavigate();
    const [companyName, setCompanyName] = useState('');
    const [industry, setIndustry] = useState('');
    const [companySize, setCompanySize] = useState('');
    const [website, setWebsite] = useState('');

    const handleContinue = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        navigate(RouteURL.onboardingConnectAts);
    };

    const handleSkip = () => {
        navigate(RouteURL.onboardingConnectAts);
    };

    const selectClass = (filled: boolean) =>
        `w-full h-[43px] appearance-none pl-4 pr-10 rounded-lg bg-white border border-[#e5e5df] text-sm focus:outline-none focus:ring-2 focus:ring-[#8fae6f] ${
            filled ? 'text-[#1a1a1a]' : 'text-[#71717a]'
        }`;

    return (
        <div className="relative min-h-screen bg-[#f5f5f0] text-[#1a1a1a] flex items-center justify-center p-4">
            <OnboardingChrome />
            <OnboardingScrim />

            <form
                onSubmit={handleContinue}
                className="relative z-10 w-full max-w-[560px]"
            >
                <OnboardingStepShell
                    maxWidth={560}
                    step={1}
                    percent={20}
                    barWidth={96}
                    title="Tell us about your company"
                    subtitle="Customize your interview portal with your company credentials and branding."
                    onSkip={handleSkip}
                    continueSubmit
                >
                    <div className="space-y-4">
                        <div>
                            <label className="block text-[13px] font-bold text-[#1a1a1a] mb-2">
                                Company Name
                            </label>
                            <input
                                type="text"
                                value={companyName}
                                onChange={(e) => setCompanyName(e.target.value)}
                                required
                                placeholder="e.g. Googleoration"
                                className="w-full h-[43px] px-4 rounded-lg bg-white border border-[#e5e5df] text-sm text-[#1a1a1a] placeholder:text-[#71717a] focus:outline-none focus:ring-2 focus:ring-[#8fae6f]"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[13px] font-bold text-[#1a1a1a] mb-2">
                                    Industry
                                </label>
                                <div className="relative">
                                    <select
                                        value={industry}
                                        onChange={(e) => setIndustry(e.target.value)}
                                        className={selectClass(!!industry)}
                                    >
                                        <option value="">Select industry...</option>
                                        <option value="technology">Technology & Software</option>
                                        <option value="finance">Finance & Banking</option>
                                        <option value="healthcare">Healthcare</option>
                                        <option value="ecommerce">E-commerce</option>
                                        <option value="consulting">Professional Services</option>
                                        <option value="other">Other</option>
                                    </select>
                                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 size-3.5 text-[#71717a]" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-[13px] font-bold text-[#1a1a1a] mb-2">
                                    Company Size
                                </label>
                                <div className="relative">
                                    <select
                                        value={companySize}
                                        onChange={(e) => setCompanySize(e.target.value)}
                                        className={selectClass(!!companySize)}
                                    >
                                        <option value="">Select size...</option>
                                        <option value="1-10">1-10 employees</option>
                                        <option value="11-50">11-50 employees</option>
                                        <option value="51-200">51-200 employees</option>
                                        <option value="201-1000">201-1000 employees</option>
                                        <option value="1000+">1000+ employees</option>
                                    </select>
                                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 size-3.5 text-[#71717a]" />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-[13px] font-bold text-[#1a1a1a] mb-2">
                                Company Website{' '}
                                <span className="font-normal text-xs text-[#71717a]">
                                    (Optional)
                                </span>
                            </label>
                            <input
                                type="url"
                                value={website}
                                onChange={(e) => setWebsite(e.target.value)}
                                placeholder="https://example.com"
                                className="w-full h-[43px] px-4 rounded-lg bg-white border border-[#e5e5df] text-sm text-[#1a1a1a] placeholder:text-[#71717a] focus:outline-none focus:ring-2 focus:ring-[#8fae6f]"
                            />
                        </div>

                        <div>
                            <label className="block text-[13px] font-bold text-[#1a1a1a] mb-2">
                                Company Logo
                            </label>
                            <div className="h-[88px] rounded-lg border border-dashed border-[#e5e5df] hover:border-[#8fae6f] bg-white px-5 flex items-center gap-5 cursor-pointer transition-colors">
                                <span className="size-12 rounded-lg bg-[#dce8d0] shrink-0 flex items-center justify-center">
                                    <ImageIcon className="size-5 text-[#4b6a4a]" />
                                </span>
                                <span>
                                    <span className="block text-[13px] font-bold text-[#4b6a4a]">
                                        Upload Logo Asset
                                    </span>
                                    <span className="block text-[11px] text-[#71717a] mt-0.5">
                                        PNG, JPG, or SVG up to 2MB
                                    </span>
                                </span>
                            </div>
                        </div>
                    </div>
                </OnboardingStepShell>
            </form>
        </div>
    );
}

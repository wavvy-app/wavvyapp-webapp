import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown, UploadCloud } from 'lucide-react';
import { RouteURL } from '@/routes/paths';
import {
    CandidateChrome,
    ProgressDots,
} from '@/components/candidate/CandidateChrome';
import { Button } from '@/components/ui/Button';
import { useInviteRedeem } from '@/hooks/app/useInviteRedeem';

const inputBase =
    'h-[47px] rounded-lg border border-[#e5e5df] bg-[#fafaf9] px-3.5 text-sm text-[#1a1a1a] placeholder:text-[#a1a19a] focus:outline-none focus:ring-2 focus:ring-[#8fae6f]';
const inputCls = `${inputBase} w-full`;
const labelCls = 'mb-1.5 block text-[14px] font-bold leading-[19.1px] text-[#1a1a1a]';

/**
 * Figma `hifi-candidate-registration` 18:159 (desktop 760) + `mobile-candidate-registration` 18:1060.
 */
export default function Registration(): React.ReactElement {
    const navigate = useNavigate();
    const { token } = useParams<{ token: string }>();
    const { data } = useInviteRedeem(token || '');
    const company = data?.recruitment.basicInformation?.companyName || 'Company';

    const [fullName, setFullName] = useState('Sarah Chen');
    const [email, setEmail] = useState('sarah.chen@email.com');
    const [phoneCode, setPhoneCode] = useState('+1');
    const [phoneNumber, setPhoneNumber] = useState('(555) 019-2834');
    const [experience, setExperience] = useState('5-8 years');
    const [location, setLocation] = useState('New York, NY');
    const [salary, setSalary] = useState('$145,000');
    const [noticePeriod, setNoticePeriod] = useState('2 weeks notice preferred');
    const [resumeFile, setResumeFile] = useState<File | null>(null);
    const [consent, setConsent] = useState(true);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setResumeFile(e.target.files[0]);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (token) navigate(RouteURL.interviewSetup(token));
    };

    const handleBack = () => {
        if (token) navigate(RouteURL.interviewWelcome(token));
    };

    return (
        <CandidateChrome
            companyName={company}
            stepLabel="Step 2 of 4: Candidate Registration"
            stepShort="Step 2 of 4"
        >
            <div className="mx-auto w-full max-w-[760px] rounded-3xl border border-[#e5e5df] bg-white p-5 sm:p-10">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h1 className="text-[18px] font-extrabold leading-tight text-[#1a1a1a] sm:text-2xl sm:leading-[32.8px]">
                            Tell us about yourself
                        </h1>
                        <p className="mt-1 text-[13px] font-normal leading-snug text-[#71717a] sm:text-sm sm:leading-[19.1px]">
                            <span className="sm:hidden">Helps customize your active interview</span>
                            <span className="hidden sm:inline">
                                This info helps customize your interview and alerts human recruiters.
                            </span>
                        </p>
                    </div>
                    <ProgressDots activeIndex={2} className="mt-2 shrink-0" />
                </div>

                <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className={labelCls} htmlFor="fullName">
                                Full Name
                            </label>
                            <input
                                id="fullName"
                                type="text"
                                className={inputCls}
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className={labelCls} htmlFor="email">
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                className={inputCls}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className={labelCls} htmlFor="phoneCode">
                                Phone Number
                            </label>
                            <div className="flex gap-2">
                                <input
                                    id="phoneCode"
                                    type="text"
                                    className={`${inputBase} w-[76px] shrink-0 px-2 text-center`}
                                    value={phoneCode}
                                    onChange={(e) => setPhoneCode(e.target.value)}
                                />
                                <input
                                    type="tel"
                                    className={`${inputBase} min-w-0 flex-1`}
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                />
                            </div>
                        </div>
                        <div>
                            <label className={labelCls} htmlFor="experience">
                                Years of Experience
                            </label>
                            <div className="relative">
                                <select
                                    id="experience"
                                    className={`${inputCls} appearance-none pr-10`}
                                    value={experience}
                                    onChange={(e) => setExperience(e.target.value)}
                                >
                                    <option>0-2 years</option>
                                    <option>2-5 years</option>
                                    <option>5-8 years</option>
                                    <option>8+ years</option>
                                </select>
                                <ChevronDown
                                    className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#71717a]"
                                    aria-hidden
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className={labelCls} htmlFor="location">
                                Current Location
                            </label>
                            <input
                                id="location"
                                type="text"
                                className={inputCls}
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className={labelCls} htmlFor="salary">
                                <span className="sm:hidden">Salary Expectation</span>
                                <span className="hidden sm:inline">
                                    Salary Expectation (USD / Annually)
                                </span>
                            </label>
                            <input
                                id="salary"
                                type="text"
                                className={inputCls}
                                value={salary}
                                onChange={(e) => setSalary(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="hidden sm:block">
                        <label className={labelCls} htmlFor="notice">
                            Availability / Notice Period
                        </label>
                        <input
                            id="notice"
                            type="text"
                            className={inputCls}
                            value={noticePeriod}
                            onChange={(e) => setNoticePeriod(e.target.value)}
                        />
                    </div>

                    <div>
                        <span className={labelCls}>Upload Resume</span>
                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#e5e5df] bg-[#fafaf9] px-4 py-8 text-center transition-colors hover:border-[#8fae6f]">
                            <input
                                type="file"
                                accept=".pdf,.docx,.rtf"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                            <UploadCloud className="size-7 text-[#1a1a1a]" aria-hidden />
                            {resumeFile ? (
                                <span className="mt-2 text-[14px] font-bold text-[#1a1a1a]">
                                    {resumeFile.name}
                                </span>
                            ) : (
                                <>
                                    <span className="mt-2 text-[14px] font-bold leading-[19.1px] text-[#1a1a1a]">
                                        <span className="sm:hidden">
                                            Click or drag PDF up to 10MB
                                        </span>
                                        <span className="hidden sm:inline">
                                            Click to upload or drag and drop
                                        </span>
                                    </span>
                                    <span className="mt-1 hidden text-[12px] font-normal leading-[16.4px] text-[#71717a] sm:block">
                                        PDF, DOCX, or RTF up to 10MB
                                    </span>
                                </>
                            )}
                        </label>
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 pt-1">
                        <input
                            type="checkbox"
                            checked={consent}
                            onChange={(e) => setConsent(e.target.checked)}
                            className="mt-1 size-4 shrink-0 rounded border-[#e5e5df] accent-[#8fae6f]"
                        />
                        <span className="text-[12px] font-normal leading-[16.4px] text-[#71717a]">
                            <span className="hidden font-bold text-[#1a1a1a] sm:inline">
                                Interview Recording and Privacy Consent
                                <br />
                            </span>
                            <span className="sm:hidden">
                                I consent to Wavvy processing these recordings and my profile
                                strictly for hiring purposes.
                            </span>
                            <span className="hidden sm:inline">
                                I understand that this interview requires video and audio
                                recordings of my responses to structured questions. I consent to{' '}
                                {company} processing these recordings and my resume for
                                evaluation. All recordings are securely stored and will only be
                                shared with verified hiring team members in accordance with the
                                Privacy Policy.
                            </span>
                        </span>
                    </label>

                    <div className="flex items-center justify-between gap-3 pt-4">
                        <button
                            type="button"
                            onClick={handleBack}
                            className="inline-flex items-center gap-2 text-[14px] font-semibold leading-[19.1px] text-[#71717a] hover:text-[#1a1a1a]"
                        >
                            <ArrowLeft className="size-3.5" aria-hidden />
                            <span className="sm:hidden">Back</span>
                            <span className="hidden sm:inline">Back to Welcome</span>
                        </button>
                        <Button
                            type="submit"
                            className="h-[43px] rounded-[99px] px-6 text-sm font-bold text-[#1a1a1a] sm:h-[47px]"
                        >
                            <span className="sm:hidden">Continue</span>
                            <span className="hidden sm:inline">Continue to Setup</span>
                            <ArrowRight className="hidden size-4 sm:block" aria-hidden />
                        </Button>
                    </div>
                </form>
            </div>
        </CandidateChrome>
    );
}

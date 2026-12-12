import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RouteURL } from '@/routes/paths';
import { ChevronDown, Image, X } from 'lucide-react';
import { toast } from '@/components/ui/Toast';

/**
 * Figma `hifi-add-new-client` 18:4458.
 * Configure isolated recruitment profiles, workspace permissions, and brand logos.
 * Content width 1136 (left 712 + gap 24 + right 400) under DashboardLayout cream canvas.
 */
export default function AddNewClient({
    onClose,
    isModal = false,
}: {
    onClose?: () => void;
    isModal?: boolean;
}): React.ReactElement {
    const navigate = useNavigate();
    const [clientName, setClientName] = useState('');
    const [websiteUrl, setWebsiteUrl] = useState('');
    const [industry, setIndustry] = useState('');
    const [companySize, setCompanySize] = useState('');
    const [notes, setNotes] = useState('');

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success(`Client "${clientName}" saved successfully!`);
        if (onClose) {
            onClose();
        } else {
            navigate(RouteURL.recruitments);
        }
    };

    const handleCancel = () => {
        if (onClose) {
            onClose();
        } else {
            navigate(-1);
        }
    };

    const inputClass =
        'h-[43px] w-full rounded-lg border border-[#e5e5df] bg-white px-3 text-sm text-[#1a1a1a] placeholder:text-[#71717a] focus:outline-none focus:ring-2 focus:ring-[#8fae6f]';

    const labelClass = 'mb-2 block text-xs font-bold leading-[16.4px] text-[#1a1a1a]';

    const content = (
        <div className="mx-auto w-full max-w-[1136px]">
            <div className="mb-6">
                <div className="mb-2 flex items-center gap-2 text-xs leading-[16.4px]">
                    <span className="text-[#71717a]">Clients</span>
                    <span className="text-[#71717a]" aria-hidden="true">
                        {'>'}
                    </span>
                    <span className="font-semibold text-[#1a1a1a]">Add New Client</span>
                    {isModal && onClose && (
                        <button
                            type="button"
                            onClick={onClose}
                            className="ml-auto rounded-md p-1 text-[#71717a] hover:text-[#1a1a1a]"
                            aria-label="Close"
                        >
                            <X className="size-4" />
                        </button>
                    )}
                </div>
                <h1 className="text-[32px] font-extrabold leading-[43.71px] text-[#1a1a1a]">
                    Add New Client
                </h1>
                <p className="mt-2 text-sm leading-[19.12px] text-[#71717a]">
                    Configure isolated recruitment profiles, workspace permissions, and brand logos.
                </p>
            </div>

            <form onSubmit={handleSave}>
                <div className="flex items-start gap-6">
                    <div className="flex min-w-0 flex-1 flex-col gap-6">
                        <div className="rounded-2xl border border-[#e5e5df] bg-white p-6">
                            <h2 className="text-lg font-extrabold leading-[24.59px] text-[#1a1a1a]">
                                Company Profile
                            </h2>
                            <div className="mt-5 space-y-5">
                                <div>
                                    <label className={labelClass} htmlFor="client-company-name">
                                        Company Name
                                    </label>
                                    <input
                                        id="client-company-name"
                                        type="text"
                                        value={clientName}
                                        onChange={(e) => setClientName(e.target.value)}
                                        required
                                        placeholder="e.g. Googleoration"
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label className={labelClass} htmlFor="client-website-url">
                                        Website URL
                                    </label>
                                    <input
                                        id="client-website-url"
                                        type="url"
                                        value={websiteUrl}
                                        onChange={(e) => setWebsiteUrl(e.target.value)}
                                        placeholder="https://example.com"
                                        className={inputClass}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelClass} htmlFor="client-industry">
                                            Industry
                                        </label>
                                        <div className="relative">
                                            <select
                                                id="client-industry"
                                                value={industry}
                                                onChange={(e) => setIndustry(e.target.value)}
                                                required
                                                className={`${inputClass} appearance-none pr-9 ${
                                                    industry ? 'text-[#1a1a1a]' : 'text-[#71717a]'
                                                }`}
                                            >
                                                <option value="">Select Industry</option>
                                                <option value="technology">Technology</option>
                                                <option value="finance">Finance</option>
                                                <option value="healthcare">Healthcare</option>
                                                <option value="retail">Retail &amp; E-commerce</option>
                                                <option value="media">Media &amp; Entertainment</option>
                                            </select>
                                            <ChevronDown
                                                className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-[#71717a]"
                                                aria-hidden="true"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className={labelClass} htmlFor="client-company-size">
                                            Company Size
                                        </label>
                                        <div className="relative">
                                            <select
                                                id="client-company-size"
                                                value={companySize}
                                                onChange={(e) => setCompanySize(e.target.value)}
                                                required
                                                className={`${inputClass} appearance-none pr-9 ${
                                                    companySize
                                                        ? 'text-[#1a1a1a]'
                                                        : 'text-[#71717a]'
                                                }`}
                                            >
                                                <option value="">Select Size Range</option>
                                                <option value="1-10">1-10 employees</option>
                                                <option value="11-50">11-50 employees</option>
                                                <option value="51-200">51-200 employees</option>
                                                <option value="201-1000">201-1000 employees</option>
                                                <option value="1000+">1000+ employees</option>
                                            </select>
                                            <ChevronDown
                                                className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-[#71717a]"
                                                aria-hidden="true"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-[#e5e5df] bg-white p-6">
                            <h2 className="text-base font-extrabold leading-[21.86px] text-[#1a1a1a]">
                                Additional Internal Notes
                            </h2>
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                aria-label="Additional Internal Notes"
                                placeholder="Add specific notes regarding this client's recruitment pipelines, SLAs, or special requirements..."
                                className="mt-3 h-[100px] w-full resize-none rounded-lg border border-[#e5e5df] bg-white p-3 text-sm text-[#1a1a1a] placeholder:text-[#71717a] focus:outline-none focus:ring-2 focus:ring-[#8fae6f]"
                            />
                        </div>
                    </div>

                    <div className="w-[400px] shrink-0">
                        <div className="rounded-2xl border border-[#e5e5df] bg-white p-6">
                            <h2 className="text-base font-extrabold leading-[21.86px] text-[#1a1a1a]">
                                Company Logo
                            </h2>
                            <div className="mt-4 flex h-[200px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#8fae6f] bg-[#f5f5f0] text-center transition-colors">
                                <Image className="size-8 text-[#71717a]" aria-hidden="true" />
                                <div className="mt-3">
                                    <span className="block text-[13px] font-bold leading-[17.76px] text-[#1a1a1a]">
                                        Drag and drop logo here
                                    </span>
                                    <span className="mt-1 block text-[11px] leading-[15.03px] text-[#71717a]">
                                        PNG or JPG up to 5MB
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    className="mt-3 h-[43px] rounded-[99px] border border-[#e5e5df] bg-white px-6 text-sm font-bold text-[#1a1a1a] transition-colors hover:bg-[#f5f5f0]"
                                >
                                    Browse Files
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex items-center justify-end gap-4 border-t border-[#e5e5df] pt-6">
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="h-[43px] rounded-[99px] border border-[#e5e5df] bg-white px-6 text-sm font-bold text-[#1a1a1a] transition-colors hover:bg-[#f5f5f0]"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="h-[43px] rounded-[99px] bg-[#8fae6f] px-6 text-sm font-bold text-[#1a1a1a] transition-colors hover:bg-[#7e9d5e]"
                    >
                        Save Client
                    </button>
                </div>
            </form>
        </div>
    );

    if (isModal) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
                <div className="w-full max-w-[1136px] py-4">{content}</div>
            </div>
        );
    }

    return content;
}

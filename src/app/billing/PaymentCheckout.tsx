import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { RouteURL } from '@/routes/paths';
import { WavvyBrandMark } from '@/components/base/common/WavvyBrandMark';
import { ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react';

/**
 * Figma `hifi-desktop-payment` 18:4996.
 * Payment details screen with both Paid ("Start Subscription") and Free ("Skip for now - start with free plan") flows.
 */
export default function PaymentCheckout(): React.ReactElement {
    const navigate = useNavigate();
    const location = useLocation();
    const planState = (location.state as { plan?: string; billingCycle?: string }) || {};
    const planName = planState.plan || 'Professional';
    const isAnnual = planState.billingCycle === 'annually';

    const [cardholderName, setCardholderName] = useState('Sarah Jenkins');
    const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
    const [expiry, setExpiry] = useState('12/28');
    const [cvc, setCvc] = useState('888');
    const [showCvc, setShowCvc] = useState(false);
    const [zip, setZip] = useState('10001');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const price = isAnnual ? '$39.00' : '$49.00';
    const cycleLabel = isAnnual ? 'Annually' : 'Monthly';

    const handleStartSubscription = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate immediate successful processing
        setTimeout(() => {
            setIsSubmitting(false);
            navigate(RouteURL.onboardingWelcome);
        }, 500);
    };

    const handleSkipToFree = () => {
        // Free flow path explicitly available on payment screen
        navigate(RouteURL.onboardingWelcome);
    };

    return (
        <div className="min-h-screen bg-[#f5f5f0] text-[#1a1a1a] flex flex-col font-sans">
            {/* Top header */}
            <header className="h-[67px] bg-white border-b border-[#e5e5df] px-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <WavvyBrandMark />
                    <span className="bg-[#1e1f1a] text-white text-[10px] font-bold tracking-wider px-2 py-0.5 rounded">
                        WISE AI
                    </span>
                </div>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#dce8d0] text-[#4b6a4a] text-xs font-semibold uppercase tracking-wider">
                    SECURE CHECKOUT
                </div>
            </header>

            {/* Main checkout container */}
            <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    {/* Left: Form */}
                    <div className="lg:col-span-7">
                        <div className="mb-6">
                            <h1 className="text-2xl md:text-3xl font-extrabold text-[#1a1a1a]">
                                Payment Details
                            </h1>
                            <p className="text-sm text-[#71717a] mt-1.5">
                                Provide your corporate billing credentials to activate your {planName} plan subscription.
                            </p>
                        </div>

                        <form onSubmit={handleStartSubscription} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-[#1a1a1a] mb-1.5">
                                    Cardholder Name
                                </label>
                                <input
                                    type="text"
                                    value={cardholderName}
                                    onChange={(e) => setCardholderName(e.target.value)}
                                    required
                                    className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#e5e5df] text-sm text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#8fae6f] focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-[#1a1a1a] mb-1.5">
                                    Card Number
                                </label>
                                <input
                                    type="text"
                                    value={cardNumber}
                                    onChange={(e) => setCardNumber(e.target.value)}
                                    required
                                    placeholder="4111 2222 3333 4444"
                                    className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#e5e5df] text-sm text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#8fae6f] focus:border-transparent font-mono"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-[#1a1a1a] mb-1.5">
                                        Expiry Date
                                    </label>
                                    <input
                                        type="text"
                                        value={expiry}
                                        onChange={(e) => setExpiry(e.target.value)}
                                        required
                                        placeholder="MM/YY"
                                        className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#e5e5df] text-sm text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#8fae6f] focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-[#1a1a1a] mb-1.5">
                                        Security Code (CVC)
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showCvc ? 'text' : 'password'}
                                            value={cvc}
                                            onChange={(e) => setCvc(e.target.value)}
                                            required
                                            maxLength={4}
                                            placeholder="123"
                                            className="w-full h-11 px-3.5 pr-10 rounded-lg bg-white border border-[#e5e5df] text-sm text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#8fae6f] focus:border-transparent"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowCvc(!showCvc)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#71717a] hover:text-[#1a1a1a]"
                                        >
                                            {showCvc ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-[#1a1a1a] mb-1.5">
                                    Billing Address / ZIP
                                </label>
                                <input
                                    type="text"
                                    value={zip}
                                    onChange={(e) => setZip(e.target.value)}
                                    required
                                    placeholder="10001"
                                    className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#e5e5df] text-sm text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#8fae6f] focus:border-transparent"
                                />
                            </div>

                            {/* CTAs */}
                            <div className="pt-4 space-y-3">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full h-12 rounded-full bg-[#8fae6f] hover:bg-[#7e9d5e] text-[#1e1f1a] font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-sm"
                                >
                                    <span>{isSubmitting ? 'Processing...' : 'Start Subscription'}</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>

                                <div className="text-center pt-1">
                                    <button
                                        type="button"
                                        onClick={handleSkipToFree}
                                        className="text-xs font-medium text-[#71717a] hover:text-[#1a1a1a] transition-colors"
                                    >
                                        Skip for now - start with free plan
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* Right: Order Summary */}
                    <div className="lg:col-span-5 space-y-4">
                        <div className="bg-white border border-[#e5e5df] rounded-2xl p-6">
                            <h2 className="text-lg font-bold text-[#1a1a1a] mb-4">
                                Order Summary
                            </h2>

                            <div className="space-y-3 text-xs">
                                <div className="flex justify-between items-center py-1">
                                    <span className="font-semibold text-[#1a1a1a]">{planName} Plan</span>
                                    <span className="font-semibold text-[#1a1a1a]">{price} / mo</span>
                                </div>
                                <div className="flex justify-between items-center py-1">
                                    <span className="text-[#71717a]">Billing cycle</span>
                                    <span className="font-medium text-[#1a1a1a]">{cycleLabel}</span>
                                </div>
                                <div className="flex justify-between items-center py-1">
                                    <span className="text-[#71717a]">Tax</span>
                                    <span className="text-[#1a1a1a]">Calculated at checkout</span>
                                </div>

                                <div className="h-px bg-[#e5e5df] my-3" />

                                <div className="flex justify-between items-baseline pt-1">
                                    <span className="text-sm font-bold text-[#1a1a1a]">Total due today</span>
                                    <span className="text-2xl font-extrabold text-[#4b6a4a]">{price}</span>
                                </div>
                            </div>
                        </div>

                        {/* Guaranteed Safe Checkout banner */}
                        <div className="bg-[#dce8d0] border border-[#8fae6f]/40 rounded-xl p-4 flex items-center gap-3">
                            <ShieldCheck className="w-5 h-5 text-[#4b6a4a] shrink-0" />
                            <div>
                                <h4 className="text-xs font-bold text-[#1a1a1a]">Guaranteed Safe Checkout</h4>
                                <p className="text-[11px] text-[#4b6a4a] mt-0.5">
                                    Fully encrypted SSL connection. Cancel at any time.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

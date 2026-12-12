import { Outlet } from 'react-router-dom';
import { Toaster } from '@/components/ui/Sonner';

/** Invitation-scoped candidate shell — cream page #fafaf9 (Figma candidate frames). */
export default function CandidateLayout() {
    return (
        <div className="min-h-screen bg-[#fafaf9] font-[Manrope] text-[#1a1a1a]">
            <Outlet />
            <Toaster position="top-right" />
        </div>
    );
}

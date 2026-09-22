import { Outlet } from 'react-router-dom';
import { Toaster } from '@/components/ui/Sonner';

/** Invitation-scoped candidate shell — not DashboardLayout; cream page #fafaf9. */
export default function CandidateLayout() {
    return (
        <div className="min-h-screen bg-[#fafaf9] font-[Manrope] text-ink">
            <Outlet />
            <Toaster position="top-right" />
        </div>
    );
}

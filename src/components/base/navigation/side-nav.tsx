import type { LucideIcon } from 'lucide-react';
import {
    Briefcase,
    ChevronDown,
    ChevronRight,
    LayoutGrid,
    LogOut,
    Plus,
    Settings,
    User,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    useSidebar,
} from '@/components/ui/Sidebar';
import { Button } from '@/components/ui/Button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';
import { RouteURL } from '@/routes/paths';
import useContextType from '@/context/useContextType';
import useAuth from '@/hooks/app/useAuth';
import { cn } from '@/lib/cn';
import { isSidebarPathActive } from '@/utils/pathname.util';

const NAV: Array<{ title: string; path: string; icon: LucideIcon; exact?: boolean }> = [
    { title: 'Dashboard', path: RouteURL.dashboard, icon: LayoutGrid, exact: true },
    { title: 'Recruitments', path: RouteURL.recruitments, icon: Briefcase },
    { title: 'Settings', path: RouteURL.settings, icon: Settings },
];

function WavvyMark() {
    return (
        <div className="flex size-6 shrink-0 items-center justify-center rounded-[6px] bg-primary">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path
                    d="M1 7.5C2.5 5.5 4 4.5 5.5 5.5C7 6.5 7.5 9 9.5 9C11 9 12.5 7.5 13 6"
                    stroke="#1a1a1a"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
            </svg>
        </div>
    );
}

export default function AppSidebar() {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout } = useAuth({ enableSessionEffect: false });
    const { userContext } = useContextType();
    const { isMobile, state } = useSidebar();
    const collapsed = !isMobile && state === 'collapsed';

    const user = userContext?.user;
    const displayName =
        user?.firstName || user?.lastName
            ? `${user?.firstName ?? ''} ${user?.lastName ?? ''}`.trim()
            : user?.email || 'Recruiter';
    const roleLabel =
        user?.userType === 'business'
            ? 'Lead Recruiter'
            : user?.userType === 'recruiter'
              ? 'Lead Recruiter'
              : user?.userType || 'Lead Recruiter';

    return (
        <Sidebar collapsible="icon" className="border-r border-[var(--wavvy-hairline)] bg-white">
            <SidebarHeader className="gap-4 px-5 pt-5 pb-2">
                <Link
                    to={RouteURL.dashboard}
                    className="flex items-center gap-2"
                    aria-label="Wavvy home"
                >
                    <WavvyMark />
                    {!collapsed && (
                        <span className="font-[Manrope] text-xl font-extrabold tracking-normal text-ink">
                            Wavvy
                        </span>
                    )}
                </Link>

                {!collapsed && (
                    <button
                        type="button"
                        className="flex h-[34px] w-full items-center justify-between rounded-[10px] border border-[var(--wavvy-hairline)] bg-[var(--wavvy-page)] px-3"
                        aria-label="Workspace switcher"
                    >
                        <span className="flex items-center gap-2">
                            <span className="size-[18px] rounded bg-[var(--wavvy-brand-deep)]" />
                            <span className="text-[13px] font-bold text-ink">Workspace</span>
                        </span>
                        <ChevronDown className="size-3 text-muted-foreground" />
                    </button>
                )}

                <Button
                    variant="primary"
                    size="sm"
                    className={cn(
                        'h-[38px] w-full rounded-[99px] bg-primary text-[13px] font-bold text-[var(--wavvy-ink)] hover:bg-primary-active',
                        collapsed && 'px-0',
                    )}
                    iconBefore={<Plus className="size-3.5" />}
                    onClick={() => navigate(RouteURL.recruitmentNew)}
                >
                    {!collapsed && 'Create Recruitment'}
                </Button>
            </SidebarHeader>

            <SidebarContent className="px-5 pt-2">
                <nav className="flex flex-col gap-1">
                    {NAV.map((item) => {
                        const active = isSidebarPathActive(location.pathname, item.path, {
                            exact: item.exact ?? false,
                        });
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={cn(
                                    'flex h-[39px] items-center gap-3 rounded-[99px] px-4 text-sm transition-colors',
                                    active
                                        ? 'bg-[var(--wavvy-brand-tint)] font-bold text-ink'
                                        : 'font-medium text-[var(--wavvy-nav-inactive)] hover:text-ink',
                                )}
                            >
                                <Icon className="size-4 shrink-0" />
                                {!collapsed && <span>{item.title}</span>}
                            </Link>
                        );
                    })}
                </nav>
            </SidebarContent>

            <SidebarFooter className="mt-auto gap-3 px-5 pb-5">
                {!collapsed && (
                    <div className="rounded-xl bg-[var(--wavvy-inverse)] p-3.5">
                        <p className="text-xs font-bold text-white">Try AI Interviews!</p>
                        <p className="mt-1 text-[11px] leading-[1.4] text-[var(--wavvy-muted-soft)]">
                            Screen asynchronously with fully automated agents.
                        </p>
                        <Link
                            to={RouteURL.recruitmentNew}
                            className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-primary"
                        >
                            Get Started
                            <ChevronRight className="size-2.5" aria-hidden />
                        </Link>
                    </div>
                )}

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button
                            type="button"
                            className={cn(
                                'flex w-full items-center gap-2.5 border-t border-[var(--wavvy-hairline)] pt-3 text-left outline-none',
                                'rounded-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                            )}
                            aria-label="User menu"
                        >
                            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--wavvy-brand-tint)] text-xs font-bold text-[var(--wavvy-brand-deep)]">
                                {displayName.charAt(0).toUpperCase()}
                            </div>
                            {!collapsed && (
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-[13px] font-bold text-ink">{displayName}</p>
                                    <p className="truncate text-[11px] text-muted-foreground">{roleLabel}</p>
                                </div>
                            )}
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        side="top"
                        align="start"
                        sideOffset={8}
                        className="w-56 border-[var(--wavvy-hairline)] bg-white font-[Manrope] shadow-sm"
                    >
                        <DropdownMenuItem
                            className="cursor-pointer gap-2 text-[13px] font-medium text-ink"
                            onClick={() => navigate(RouteURL.profile)}
                        >
                            <User className="size-4" />
                            Profile settings
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="bg-[var(--wavvy-hairline)]" />
                        <DropdownMenuItem
                            variant="destructive"
                            className="cursor-pointer gap-2 text-[13px] font-medium"
                            onClick={() => void logout()}
                        >
                            <LogOut className="size-4" />
                            Logout
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarFooter>
        </Sidebar>
    );
}

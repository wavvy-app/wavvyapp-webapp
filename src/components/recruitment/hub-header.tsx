import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { RouteURL } from '@/routes/paths';
import { cn } from '@/lib/cn';
import { StatusBadge } from './status-badge';

const BASE_TABS = [
    { key: 'overview', label: 'Overview', path: RouteURL.recruitmentOverview },
    { key: 'candidates', label: 'Candidates', path: RouteURL.recruitmentCandidates },
    { key: 'questions', label: 'Questions', path: RouteURL.recruitmentQuestions },
    { key: 'analytics', label: 'Analytics', path: RouteURL.recruitmentAnalytics },
    { key: 'settings', label: 'Settings', path: RouteURL.recruitmentSettings },
] as const;

type TabKey = (typeof BASE_TABS)[number]['key'] | 'interview';

type Props = {
    title: string;
    status?: string;
    active: TabKey;
    badges?: ReactNode;
    actions?: ReactNode;
    /** Figma `hifi-recruitment-no-candidates` only — Interview tab label, no artboard. */
    showInterviewTab?: boolean;
    banner?: ReactNode;
};

export function HubHeader({
    title,
    status,
    active,
    badges,
    actions,
    showInterviewTab = false,
    banner,
}: Props) {
    const { id = '' } = useParams();

    const tabs: Array<{ key: TabKey; label: string; path: (id: string) => string }> = [
        ...BASE_TABS.slice(0, 2),
        ...(showInterviewTab
            ? [
                  {
                      key: 'interview' as const,
                      label: 'Interview',
                      path: RouteURL.recruitmentCandidates,
                  },
              ]
            : []),
        ...BASE_TABS.slice(2),
    ];

    return (
        <div className="mb-6">
            <p className="mb-2 text-xs text-muted-foreground">
                <Link to={RouteURL.recruitments} className="hover:text-ink">
                    Recruitments
                </Link>
                <span className="mx-1.5">&gt;</span>
                <span>{title || 'Recruitment'}</span>
            </p>
            <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                    <h1 className="text-[26px] font-extrabold leading-tight text-ink">{title}</h1>
                    {status ? <StatusBadge status={status} /> : null}
                    {badges}
                </div>
                {actions}
            </div>
            {banner}
            <div className="flex gap-1 border-b border-[var(--wavvy-hairline)]">
                {tabs.map((tab) => {
                    const isActive = tab.key === active;
                    return (
                        <Link
                            key={tab.key}
                            to={tab.path(id)}
                            className={cn(
                                'relative px-4 py-2.5 text-sm transition-colors',
                                isActive
                                    ? 'font-bold text-[var(--wavvy-brand-deep)]'
                                    : 'font-medium text-muted-foreground hover:text-ink',
                            )}
                        >
                            {tab.label}
                            {isActive && (
                                <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-[var(--wavvy-brand-deep)]" />
                            )}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}

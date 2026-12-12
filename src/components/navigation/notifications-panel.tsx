import React, { useState } from 'react';
import { Bell, Clock, X } from 'lucide-react';

interface NotificationItem {
    id: string;
    tag:
        | 'NEW SUBMISSION'
        | 'AI ANALYSIS READY'
        | 'PIPELINE UPDATE'
        | 'DEADLINE WARNING'
        | 'CANDIDATE VIEWED'
        | 'RECRUITMENT PUBLISHED';
    category: 'recruitments' | 'candidates';
    time: string;
    text: string;
    unread: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
    {
        id: '1',
        tag: 'NEW SUBMISSION',
        category: 'candidates',
        time: '2 min ago',
        text: 'Marta Kowalska has completed the AI screening interview for Senior UX Designer.',
        unread: true,
    },
    {
        id: '2',
        tag: 'AI ANALYSIS READY',
        category: 'candidates',
        time: '15 min ago',
        text: 'Evaluation insights are processed and matching profiles optimized for candidate Piotr Nowak.',
        unread: true,
    },
    {
        id: '3',
        tag: 'PIPELINE UPDATE',
        category: 'recruitments',
        time: '1 hour ago',
        text: '3 new candidates applied to Senior Backend Developer role.',
        unread: true,
    },
    {
        id: '4',
        tag: 'DEADLINE WARNING',
        category: 'recruitments',
        time: '3 hours ago',
        text: 'Application deadline for Product Manager closes in 24 hours.',
        unread: true,
    },
    {
        id: '5',
        tag: 'CANDIDATE VIEWED',
        category: 'candidates',
        time: 'Yesterday',
        text: 'Anna Kowalska viewed her candidate profile feedback.',
        unread: false,
    },
    {
        id: '6',
        tag: 'RECRUITMENT PUBLISHED',
        category: 'recruitments',
        time: '2 days ago',
        text: 'New recruitment process launched: Data Analyst.',
        unread: false,
    },
];

const TAG_STYLES: Record<NotificationItem['tag'], { dot: string; text: string }> = {
    'NEW SUBMISSION': { dot: 'bg-[#8fae6f]', text: 'text-[#4b6a4a]' },
    'AI ANALYSIS READY': { dot: 'bg-[#3b82f6]', text: 'text-[#1e40af]' },
    'PIPELINE UPDATE': { dot: 'bg-[#8fae6f]', text: 'text-[#4b6a4a]' },
    'DEADLINE WARNING': { dot: 'bg-[#f59e0b]', text: 'text-[#92400e]' },
    'CANDIDATE VIEWED': { dot: 'bg-[#d1d1cb]', text: 'text-[#71717a]' },
    'RECRUITMENT PUBLISHED': { dot: 'bg-[#d1d1cb]', text: 'text-[#71717a]' },
};

/**
 * Figma `hifi-notifications-panel` 18:4561.
 * Full-height right side panel (400px) with tag dots + filter chips r8.
 */
export default function NotificationsPanel({
    isOpen,
    onClose,
}: {
    isOpen: boolean;
    onClose: () => void;
}): React.ReactElement | null {
    const [filter, setFilter] = useState<'all' | 'unread' | 'recruitments' | 'candidates'>('all');
    const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

    if (!isOpen) return null;

    const handleMarkAllRead = () => {
        setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    };

    const filtered = notifications.filter((n) => {
        if (filter === 'unread') return n.unread;
        if (filter === 'recruitments') return n.category === 'recruitments';
        if (filter === 'candidates') return n.category === 'candidates';
        return true;
    });

    return (
        <>
            <div
                className="fixed inset-0 z-40 bg-black/30"
                onClick={onClose}
                aria-hidden="true"
            />

            <div
                role="dialog"
                aria-label="Notifications"
                className="fixed right-0 top-0 bottom-0 z-50 w-[400px] max-w-[92vw] bg-white border-l border-[#e5e5df] flex flex-col font-sans animate-in slide-in-from-right duration-200"
            >
                <div className="p-4 border-b border-[#e5e5df] flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-2">
                        <Bell className="w-5 h-5 text-[#1a1a1a]" />
                        <h3 className="text-lg font-extrabold text-[#1a1a1a]">Notifications</h3>
                        {notifications.some((n) => n.unread) && (
                            <span className="size-2 rounded-full bg-[#8fae6f]" />
                        )}
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={handleMarkAllRead}
                            className="text-xs font-bold text-[#4b6a4a] hover:text-[#7e9d5e] transition-colors"
                        >
                            Mark all read
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="text-[#71717a] hover:text-[#1a1a1a] p-1 rounded-md"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="px-4 py-2.5 border-b border-[#e5e5df] flex items-center gap-1.5 overflow-x-auto text-xs shrink-0">
                    {(['all', 'unread', 'recruitments', 'candidates'] as const).map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setFilter(tab)}
                            className={`px-3 h-7 rounded-lg font-semibold capitalize whitespace-nowrap transition-all ${
                                filter === tab
                                    ? 'bg-[#dce8d0] text-[#4b6a4a]'
                                    : 'bg-transparent text-[#71717a] font-medium hover:text-[#1a1a1a]'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {filtered.length === 0 ? (
                        <div className="py-12 text-center text-xs text-[#71717a]">
                            No notifications in this category
                        </div>
                    ) : (
                        filtered.map((item) => {
                            const tagStyle = TAG_STYLES[item.tag];
                            return (
                                <div
                                    key={item.id}
                                    className={`p-4 rounded-xl transition-colors ${
                                        item.unread ? 'bg-[#f5f5f0]' : 'bg-transparent'
                                    }`}
                                >
                                    <div className="flex items-center justify-between mb-1.5 gap-2">
                                        <span className="flex items-center gap-1.5 min-w-0">
                                            <span
                                                className={`size-2 rounded-full shrink-0 ${tagStyle.dot}`}
                                            />
                                            <span
                                                className={`text-[11px] font-bold truncate ${tagStyle.text}`}
                                            >
                                                {item.tag}
                                            </span>
                                        </span>
                                        <span className="text-[11px] text-[#71717a] flex items-center gap-1 shrink-0">
                                            <Clock className="w-3 h-3" />
                                            <span>{item.time}</span>
                                        </span>
                                    </div>
                                    <p className="text-[13px] text-[#1a1a1a] leading-relaxed">
                                        {item.text}
                                    </p>
                                </div>
                            );
                        })
                    )}
                </div>

                <div className="p-3 border-t border-[#e5e5df] text-center shrink-0">
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-[13px] font-bold text-[#4b6a4a] hover:text-[#7e9d5e] transition-colors"
                    >
                        See all notifications
                    </button>
                </div>
            </div>
        </>
    );
}

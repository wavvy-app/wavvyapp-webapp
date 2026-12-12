import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronDown, Plus, Search } from 'lucide-react';
import { RouteURL } from '@/routes/paths';

export interface ClientItem {
    id: string;
    name: string;
    activeCount: number;
}

const DEFAULT_CLIENTS: ClientItem[] = [
    { id: 'google', name: 'Google', activeCount: 14 },
    { id: 'apple', name: 'Apple', activeCount: 5 },
    { id: 'spotify', name: 'Spotify', activeCount: 2 },
    { id: 'stripe', name: 'Stripe', activeCount: 1 },
    { id: 'notion', name: 'Notion', activeCount: 4 },
];

/**
 * Figma `hifi-client-switcher` 18:1985.
 * Interactive client workspace menu in sidebar with "+ Add New Client".
 * Trigger 200×34 r10 bg #dce8d0; dropdown 200×252 r12.
 */
export default function ClientSwitcher({
    onOpenAddModal,
}: {
    onOpenAddModal?: () => void;
}): React.ReactElement {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [selectedClient, setSelectedClient] = useState<ClientItem>(DEFAULT_CLIENTS[0]);
    const [search, setSearch] = useState('');

    const filtered = DEFAULT_CLIENTS.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleSelect = (client: ClientItem) => {
        setSelectedClient(client);
        setIsOpen(false);
    };

    const handleAddClick = () => {
        setIsOpen(false);
        if (onOpenAddModal) {
            onOpenAddModal();
        } else {
            navigate(RouteURL.clientNew);
        }
    };

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="mt-4 flex h-[34px] w-full items-center justify-between rounded-[10px] border border-[#e5e5df] bg-[#dce8d0] px-3 text-left hover:border-[#8fae6f] transition-all"
            >
                <div className="flex items-center gap-2 truncate">
                    <span className="size-[18px] rounded bg-[var(--wavvy-brand-deep)] shrink-0 flex items-center justify-center text-white text-[10px] font-bold">
                        {selectedClient.name[0]}
                    </span>
                    <span className="text-[13px] font-bold text-[#1a1a1a] truncate">
                        {selectedClient.name}
                    </span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#71717a] shrink-0" />
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                        aria-hidden="true"
                    />
                    <div className="absolute left-0 top-11 z-50 w-[200px] bg-white rounded-xl border border-[#e5e5df] shadow-xl overflow-hidden py-1.5 font-sans animate-in fade-in zoom-in-95 duration-100">
                        <div className="px-2.5 pb-2 pt-1 border-b border-[#e5e5df]">
                            <div className="relative">
                                <Search className="w-3.5 h-3.5 text-[#71717a] absolute left-2.5 top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search clients..."
                                    className="w-full h-8 pl-8 pr-2.5 rounded-lg bg-white border border-[#e5e5df] text-xs text-[#1a1a1a] placeholder:text-[#71717a] focus:outline-none focus:ring-1 focus:ring-[#8fae6f]"
                                />
                            </div>
                        </div>

                        <div className="max-h-44 overflow-y-auto py-1 px-1">
                            {filtered.map((client) => {
                                const isSelected = client.id === selectedClient.id;
                                return (
                                    <button
                                        key={client.id}
                                        type="button"
                                        onClick={() => handleSelect(client)}
                                        className={`w-full h-[34px] px-2 rounded-lg text-left flex items-center justify-between hover:bg-[#f5f5f0] transition-colors text-xs ${
                                            isSelected
                                                ? 'font-bold bg-[#dce8d0]'
                                                : 'text-[#1a1a1a]'
                                        }`}
                                    >
                                        <div className="flex items-center gap-2 truncate">
                                            <span className="size-4 rounded bg-[#e5e5df] shrink-0 flex items-center justify-center text-[9px] font-bold text-[#4b6a4a]">
                                                {client.name[0]}
                                            </span>
                                            <span className="truncate">{client.name}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] text-[#71717a]">
                                                {client.activeCount} active
                                            </span>
                                            {isSelected && (
                                                <Check className="w-3.5 h-3.5 text-[#4b6a4a]" />
                                            )}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="p-1.5 border-t border-[#e5e5df]">
                            <button
                                type="button"
                                onClick={handleAddClick}
                                className="w-full h-[34px] px-2 rounded-lg text-xs font-bold text-[#4b6a4a] flex items-center justify-center gap-1.5 hover:bg-[#f5f5f0] transition-colors"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                <span>+ Add New Client</span>
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

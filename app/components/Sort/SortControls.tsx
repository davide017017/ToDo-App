import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BarsArrowDownIcon, BarsArrowUpIcon, CalendarDaysIcon, ListBulletIcon } from '@heroicons/react/24/outline';
import { SortOrderType } from '../../types';
import { useDismiss } from '../../utils/useDismiss';

const SORT_OPTIONS = [
    { value: 'recent', label: 'Più recenti', Icon: ListBulletIcon },
    { value: 'oldest', label: 'Meno recenti', Icon: CalendarDaysIcon },
    { value: 'alphaAsc', label: 'A-Z', Icon: BarsArrowDownIcon },
    { value: 'alphaDesc', label: 'Z-A', Icon: BarsArrowUpIcon },
] as const;

interface SortControlsProps {
    sortOrder: SortOrderType;
    setSortOrder: (sortOrder: SortOrderType) => void;
}

const SortControls: React.FC<SortControlsProps> = ({ sortOrder, setSortOrder }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const current = SORT_OPTIONS.find(option => option.value === sortOrder) ?? SORT_OPTIONS[0];

    const close = useCallback((reason: 'escape' | 'outside') => {
        setIsOpen(false);
        if (reason === 'escape') buttonRef.current?.focus();
    }, []);
    useDismiss(containerRef, isOpen, close);

    useEffect(() => {
        if (isOpen) menuRef.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
    }, [isOpen]);

    const handleMenuKeyDown = (event: React.KeyboardEvent) => {
        if (event.key === 'Tab') {
            setIsOpen(false);
            return;
        }
        const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? []);
        const index = items.indexOf(document.activeElement as HTMLElement);
        const targets: Record<string, number> = {
            ArrowDown: (index + 1) % items.length,
            ArrowUp: (index - 1 + items.length) % items.length,
            Home: 0,
            End: items.length - 1,
        };
        if (event.key in targets) {
            event.preventDefault();
            items[targets[event.key]].focus();
        }
    };

    return (
        <div ref={containerRef} className="relative">
            <button
                ref={buttonRef}
                type="button"
                aria-haspopup="menu"
                aria-expanded={isOpen}
                onClick={() => setIsOpen(open => !open)}
                className="btn btn-secondary"
            >
                <current.Icon className="h-5 w-5" aria-hidden="true" />
                Ordina: {current.label}
            </button>
            {isOpen && (
                <div
                    ref={menuRef}
                    role="menu"
                    aria-label="Ordinamento"
                    onKeyDown={handleMenuKeyDown}
                    className="panel absolute left-0 top-full z-10 mt-1 flex w-48 flex-col p-1 shadow-lg"
                >
                    {SORT_OPTIONS.map(({ value, label, Icon }) => {
                        const isSelected = value === sortOrder;
                        return (
                            <button
                                key={value}
                                type="button"
                                role="menuitemradio"
                                aria-checked={isSelected}
                                tabIndex={-1}
                                onClick={() => {
                                    setSortOrder(value);
                                    setIsOpen(false);
                                    buttonRef.current?.focus();
                                }}
                                className={`focus-inset flex h-10 items-center gap-2 rounded px-3 text-sm hover:bg-slate-100 ${isSelected ? 'font-semibold' : ''}`}
                            >
                                <Icon className="h-5 w-5" aria-hidden="true" />
                                {label}
                                {isSelected && <span className="ml-auto text-blue-700" aria-hidden="true">✓</span>}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default SortControls;

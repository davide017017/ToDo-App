import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BarsArrowDownIcon, BarsArrowUpIcon, CalendarDaysIcon, ListBulletIcon, NumberedListIcon } from '@heroicons/react/24/outline';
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
                aria-label={`Ordina per: ${current.label}`}
                onClick={() => setIsOpen(open => !open)}
                className={`bg-gradient-to-r from-gray-300 to-gray-100 border border-gray-800 rounded-lg p-2 m-1 flex items-center hover:from-gray-200 hover:to-gray-400 ${isOpen ? 'ring-2 ring-blue-800' : ''}`}
            >
                <NumberedListIcon className="h-5 w-5 mx-2" aria-hidden="true" />
                <span>Ordina per:</span>
                <current.Icon className="h-4 w-4 mx-1" aria-hidden="true" />
            </button>
            {isOpen && (
                <div
                    ref={menuRef}
                    role="menu"
                    aria-label="Ordinamento"
                    onKeyDown={handleMenuKeyDown}
                    className="absolute left-1 top-full mt-1 w-48 p-1 flex flex-col rounded-md shadow-xl shadow-black bg-white ring-1 ring-black/5 z-10"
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
                                className={`flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 ${isSelected ? 'font-bold bg-green-100' : ''}`}
                            >
                                <Icon className="h-5 w-5 mr-2" aria-hidden="true" />
                                {label}
                                {isSelected && <span className="ml-auto text-green-700" aria-hidden="true">✓</span>}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default SortControls;

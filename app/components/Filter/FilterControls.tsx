import React, { useCallback, useRef, useState } from 'react';
import { AdjustmentsHorizontalIcon, MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { StatusFilterType } from '../../types';
import { useDismiss } from '../../utils/useDismiss';
import IconButton from '../UI/IconButton';

const STATUS_OPTIONS: { value: StatusFilterType; label: string }[] = [
    { value: 'all', label: 'Tutte' },
    { value: 'incomplete', label: 'In corso' },
    { value: 'completed', label: 'Fatte' },
];

interface FilterTagProps {
    removeLabel: string;
    onRemove: () => void;
    children: React.ReactNode;
}

const FilterTag: React.FC<FilterTagProps> = ({ removeLabel, onRemove, children }) => (
    <span className="flex h-8 min-w-0 items-center rounded border border-slate-500 bg-yellow-100 pl-2 text-xs text-slate-800">
        <span className="truncate">{children}</span>
        <button type="button" aria-label={removeLabel} onClick={onRemove} className="focus-inset flex h-8 w-8 shrink-0 items-center justify-center rounded">
            <XMarkIcon className="h-4 w-4" aria-hidden="true" />
        </button>
    </span>
);

interface FilterControlsProps {
    statusFilter: StatusFilterType;
    setStatusFilter: (status: StatusFilterType) => void;
    searchTerm: string;
    setSearchTerm: (searchTerm: string) => void;
}

const FilterControls: React.FC<FilterControlsProps> = ({ statusFilter, setStatusFilter, searchTerm, setSearchTerm }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const searchRef = useRef<HTMLInputElement>(null);
    const hasActiveFilters = statusFilter !== 'all' || searchTerm !== '';

    const close = useCallback((reason: 'escape' | 'outside') => {
        setIsOpen(false);
        if (reason === 'escape') buttonRef.current?.focus();
    }, []);
    useDismiss(containerRef, isOpen, close);

    const resetFilter = (reset: () => void) => {
        reset();
        buttonRef.current?.focus();
    };

    return (
        <>
            <div ref={containerRef} className="relative">
                <IconButton
                    ref={buttonRef}
                    label="Filtri"
                    Icon={AdjustmentsHorizontalIcon}
                    variant={hasActiveFilters ? 'primary' : 'secondary'}
                    tooltipSide="left"
                    aria-expanded={isOpen}
                    aria-controls="pannello-filtri"
                    onClick={() => setIsOpen(open => !open)}
                />

                {isOpen && (
                    <div id="pannello-filtri" className="panel absolute right-0 top-full z-10 mt-1 w-[17.5rem] p-3 shadow-lg">
                        <div className="relative mb-2">
                            <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-600" aria-hidden="true" />
                            <input
                                ref={searchRef}
                                type="text"
                                aria-label="Cerca tra le attività"
                                placeholder="Cerca…"
                                value={searchTerm}
                                onChange={event => setSearchTerm(event.target.value)}
                                className="field px-10"
                            />
                            {searchTerm && (
                                <button
                                    type="button"
                                    aria-label="Cancella la ricerca"
                                    onClick={() => {
                                        setSearchTerm('');
                                        searchRef.current?.focus();
                                    }}
                                    className="btn-icon focus-inset absolute right-0 top-0 text-slate-700"
                                >
                                    <XMarkIcon className="h-5 w-5" aria-hidden="true" />
                                </button>
                            )}
                        </div>
                        <fieldset>
                            <legend className="sr-only">Stato delle attività</legend>
                            <div className="flex justify-between text-sm">
                                {STATUS_OPTIONS.map(({ value, label }) => (
                                    <label key={value} className="flex h-10 cursor-pointer items-center gap-2">
                                        <input
                                            type="radio"
                                            name="stato-attivita"
                                            value={value}
                                            checked={statusFilter === value}
                                            onChange={() => setStatusFilter(value)}
                                            className="h-5 w-5 accent-blue-700"
                                        />
                                        {label}
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                    </div>
                )}
            </div>

            {hasActiveFilters && !isOpen && (
                <div className="flex w-full flex-wrap justify-end gap-2">
                    {searchTerm && (
                        <FilterTag removeLabel="Rimuovi la ricerca" onRemove={() => resetFilter(() => setSearchTerm(''))}>
                            Ricerca: &quot;{searchTerm}&quot;
                        </FilterTag>
                    )}
                    {statusFilter !== 'all' && (
                        <FilterTag removeLabel="Rimuovi il filtro" onRemove={() => resetFilter(() => setStatusFilter('all'))}>
                            {STATUS_OPTIONS.find(option => option.value === statusFilter)?.label}
                        </FilterTag>
                    )}
                </div>
            )}
        </>
    );
};

export default FilterControls;

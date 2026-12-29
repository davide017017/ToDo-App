import React, { useCallback, useRef, useState } from 'react';
import { AdjustmentsHorizontalIcon, MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { StatusFilterType } from '../../types';
import { useDismiss } from '../../utils/useDismiss';

const STATUS_OPTIONS: { value: StatusFilterType; label: string }[] = [
    { value: 'all', label: 'Tutte' },
    { value: 'incomplete', label: 'In corso' },
    { value: 'completed', label: 'Fatte' },
];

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
        <div ref={containerRef} className="relative flex flex-col items-end min-w-0">
            <button
                ref={buttonRef}
                type="button"
                aria-expanded={isOpen}
                aria-controls="pannello-filtri"
                onClick={() => setIsOpen(open => !open)}
                className={`bg-gradient-to-r from-yellow-400 to-yellow-100 border border-yellow-800 rounded-lg p-2 m-1 flex items-center hover:from-yellow-200 hover:to-yellow-400 ${isOpen ? 'ring-2 ring-yellow-800' : ''}`}
            >
                <AdjustmentsHorizontalIcon className="h-5 w-5 mx-2" aria-hidden="true" />
                Filtri
            </button>

            {hasActiveFilters && !isOpen && (
                <div className="max-w-full m-1 p-1 flex flex-wrap justify-end gap-1 rounded border border-orange-500 bg-gray-50 text-xs text-gray-800">
                    {searchTerm && (
                        <span className="max-w-full px-2 py-1 flex items-center rounded-full bg-gray-200">
                            <span className="truncate">Ricerca: &quot;{searchTerm}&quot;</span>
                            <button type="button" aria-label="Rimuovi la ricerca" onClick={() => resetFilter(() => setSearchTerm(''))} className="ml-1 shrink-0 text-red-700">
                                <XMarkIcon className="h-4 w-4" aria-hidden="true" />
                            </button>
                        </span>
                    )}
                    {statusFilter !== 'all' && (
                        <span className={`px-2 py-1 flex items-center rounded-full ${statusFilter === 'completed' ? 'bg-green-200' : 'bg-blue-200'}`}>
                            {STATUS_OPTIONS.find(option => option.value === statusFilter)?.label}
                            <button type="button" aria-label="Rimuovi il filtro" onClick={() => resetFilter(() => setStatusFilter('all'))} className="ml-1 shrink-0 text-red-700">
                                <XMarkIcon className="h-4 w-4" aria-hidden="true" />
                            </button>
                        </span>
                    )}
                </div>
            )}

            {isOpen && (
                <div id="pannello-filtri" className="absolute right-0 top-full mt-1 w-72 p-4 rounded-lg border border-black bg-yellow-100 text-black shadow-xl shadow-black z-10">
                    <div className="relative mb-4">
                        <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-600 pointer-events-none" aria-hidden="true" />
                        <input
                            ref={searchRef}
                            type="text"
                            aria-label="Cerca tra le attività"
                            placeholder="Cerca..."
                            value={searchTerm}
                            onChange={event => setSearchTerm(event.target.value)}
                            className="w-full py-2 px-10 rounded-md border border-orange-700 font-mono text-sm text-black placeholder-gray-600"
                        />
                        {searchTerm && (
                            <button
                                type="button"
                                aria-label="Cancella la ricerca"
                                onClick={() => {
                                    setSearchTerm('');
                                    searchRef.current?.focus();
                                }}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-orange-800"
                            >
                                <XMarkIcon className="h-5 w-5" aria-hidden="true" />
                            </button>
                        )}
                    </div>
                    <fieldset>
                        <legend className="sr-only">Stato delle attività</legend>
                        <div className="flex justify-between">
                            {STATUS_OPTIONS.map(({ value, label }) => (
                                <label key={value} className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="stato-attivita"
                                        value={value}
                                        checked={statusFilter === value}
                                        onChange={() => setStatusFilter(value)}
                                        className="h-5 w-5 accent-blue-800"
                                    />
                                    {label}
                                </label>
                            ))}
                        </div>
                    </fieldset>
                </div>
            )}
        </div>
    );
};

export default FilterControls;

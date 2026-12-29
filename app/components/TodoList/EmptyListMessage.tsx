import React from 'react';
import { PencilSquareIcon } from '@heroicons/react/24/outline';

interface EmptyListMessageProps {
    hasTodos: boolean;
    searchTerm: string;
}

const getMessage = (hasTodos: boolean, searchTerm: string): string => {
    if (!hasTodos) return 'La lista è vuota. Inizia ad aggiungere attività!';
    if (searchTerm.trim()) return `Nessuna corrispondenza per "${searchTerm}".`;
    return 'Nessuna attività corrisponde al filtro.';
};

const EmptyListMessage: React.FC<EmptyListMessageProps> = ({ hasTodos, searchTerm }) => (
    <div className="rounded border border-dashed border-slate-500 bg-white/80 p-6 text-center">
        <PencilSquareIcon className="mx-auto mb-2 h-8 w-8 text-slate-500" aria-hidden="true" />
        <p className="break-anywhere text-sm text-slate-700">{getMessage(hasTodos, searchTerm)}</p>
    </div>
);

export default EmptyListMessage;

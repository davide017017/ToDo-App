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
    <div className="text-center py-4 px-4 rounded-md bg-gray-50/90 border border-gray-400 border-dashed">
        <PencilSquareIcon className="h-10 w-10 mx-auto text-gray-500 mb-2" aria-hidden="true" />
        <p className="text-gray-700 text-sm italic break-anywhere">{getMessage(hasTodos, searchTerm)}</p>
    </div>
);

export default EmptyListMessage;

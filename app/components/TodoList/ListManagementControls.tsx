import React, { useState } from 'react';
import { ListBulletIcon } from '@heroicons/react/24/outline';
import { TodoList } from '../../types';

type FormMode = 'create' | 'rename';

interface ListNameFormProps {
    mode: FormMode;
    initialName: string;
    onSubmit: (name: string) => void;
    onCancel: () => void;
}

const FORM_TEXT = {
    create: { label: 'Nome nuova lista', submit: 'Crea', color: 'bg-green-700 hover:bg-green-800 text-white' },
    rename: { label: 'Nuovo nome della lista', submit: 'Rinomina', color: 'bg-yellow-400 hover:bg-yellow-500 text-black' },
};

const ListNameForm: React.FC<ListNameFormProps> = ({ mode, initialName, onSubmit, onCancel }) => {
    const [name, setName] = useState(initialName);
    const { label, submit, color } = FORM_TEXT[mode];

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (name.trim()) onSubmit(name);
    };

    return (
        <form onSubmit={handleSubmit} className="pt-4 flex flex-col gap-3">
            <input
                type="text"
                autoFocus
                aria-label={label}
                placeholder={`${label}...`}
                value={name}
                onChange={event => setName(event.target.value)}
                className="w-full p-1 border border-gray-700 rounded text-black text-sm text-center placeholder-gray-600"
            />
            <div className="flex justify-center gap-2">
                <button type="submit" className={`${color} font-medium py-1 px-2 rounded-md text-sm`}>{submit}</button>
                <button type="button" onClick={onCancel} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium py-1 px-2 rounded-md text-sm">Annulla</button>
            </div>
        </form>
    );
};

interface ListManagementControlsProps {
    currentList: TodoList | undefined;
    createList: (name: string) => void;
    renameList: (listId: string, name: string) => void;
    requestDelete: () => void;
}

const ListManagementControls: React.FC<ListManagementControlsProps> = ({ currentList, createList, renameList, requestDelete }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [formMode, setFormMode] = useState<FormMode | null>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);
    const focusButton = (name: 'toggle' | FormMode) =>
        containerRef.current?.querySelector<HTMLElement>(`[data-button="${name}"]`)?.focus();

    const closeForm = () => {
        if (formMode) focusButton(formMode);
        setFormMode(null);
    };

    const handleKeyDown = (event: React.KeyboardEvent) => {
        if (event.key !== 'Escape' || !isOpen) return;
        if (formMode) {
            closeForm();
        } else {
            setIsOpen(false);
            focusButton('toggle');
        }
    };

    const handleSubmit = (name: string) => {
        if (formMode === 'create') createList(name);
        if (formMode === 'rename' && currentList) renameList(currentList.id, name);
        closeForm();
    };

    return (
        <div ref={containerRef} onKeyDown={handleKeyDown}>
            <div className="mb-2 flex justify-center">
                <button
                    type="button"
                    data-button="toggle"
                    aria-expanded={isOpen}
                    onClick={() => {
                        setIsOpen(open => !open);
                        setFormMode(null);
                    }}
                    className={`flex items-center py-2 px-3 rounded border border-black text-gray-800 ${isOpen ? 'bg-yellow-400 hover:bg-yellow-500 ring-2 ring-offset-2 ring-yellow-400' : 'bg-yellow-100 hover:bg-yellow-200'}`}
                >
                    <ListBulletIcon className="h-5 w-5 mr-2" aria-hidden="true" />
                    Gestione Liste
                </button>
            </div>

            {isOpen && (
                <div className="mb-4 mt-3 p-4 rounded-lg border border-black bg-yellow-100">
                    <div className="flex justify-center gap-3">
                        <button type="button" data-button="create" aria-expanded={formMode === 'create'} onClick={() => setFormMode('create')} className={`bg-green-700 hover:bg-green-800 text-white font-medium py-1 px-2 rounded-md text-sm ${formMode === 'create' ? 'ring-2 ring-offset-2 ring-green-700' : ''}`}>
                            Crea Lista
                        </button>
                        <button type="button" data-button="rename" aria-expanded={formMode === 'rename'} onClick={() => setFormMode('rename')} className={`bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-1 px-2 rounded-md text-sm ${formMode === 'rename' ? 'ring-2 ring-offset-2 ring-yellow-500' : ''}`}>
                            Rinomina Lista
                        </button>
                        <button type="button" onClick={requestDelete} className="bg-red-600 hover:bg-red-700 text-white font-medium py-1 px-2 rounded-md text-sm">
                            Elimina Lista
                        </button>
                    </div>
                    {formMode && (
                        <ListNameForm
                            key={`${formMode}-${currentList?.id}`}
                            mode={formMode}
                            initialName={formMode === 'rename' ? currentList?.name ?? '' : ''}
                            onSubmit={handleSubmit}
                            onCancel={closeForm}
                        />
                    )}
                </div>
            )}
        </div>
    );
};

export default ListManagementControls;

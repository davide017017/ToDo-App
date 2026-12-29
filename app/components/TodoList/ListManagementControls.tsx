import React, { useRef, useState } from 'react';
import { TodoList } from '../../types';

type FormMode = 'create' | 'rename';

interface ListNameFormProps {
    mode: FormMode;
    initialName: string;
    onSubmit: (name: string) => void;
    onCancel: () => void;
}

const FORM_TEXT = {
    create: { label: 'Nome nuova lista', submit: 'Crea' },
    rename: { label: 'Nuovo nome della lista', submit: 'Rinomina' },
};

const ListNameForm: React.FC<ListNameFormProps> = ({ mode, initialName, onSubmit, onCancel }) => {
    const [name, setName] = useState(initialName);
    const { label, submit } = FORM_TEXT[mode];

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (name.trim()) onSubmit(name);
    };

    return (
        <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-2">
            <input
                type="text"
                autoFocus
                aria-label={label}
                placeholder={`${label}…`}
                value={name}
                onChange={event => setName(event.target.value)}
                className="field"
            />
            <div className="flex gap-2">
                <button type="submit" className="btn btn-primary">{submit}</button>
                <button type="button" onClick={onCancel} className="btn btn-secondary">Annulla</button>
            </div>
        </form>
    );
};

interface ListManagementControlsProps {
    currentList: TodoList | undefined;
    createList: (name: string) => void;
    renameList: (listId: string, name: string) => void;
    requestDelete: () => void;
    onClose: () => void;
}

const ListManagementControls: React.FC<ListManagementControlsProps> = ({ currentList, createList, renameList, requestDelete, onClose }) => {
    const [formMode, setFormMode] = useState<FormMode | null>(null);
    const createRef = useRef<HTMLButtonElement>(null);
    const renameRef = useRef<HTMLButtonElement>(null);

    const closeForm = () => {
        (formMode === 'create' ? createRef : renameRef).current?.focus();
        setFormMode(null);
    };

    const handleKeyDown = (event: React.KeyboardEvent) => {
        if (event.key !== 'Escape') return;
        if (formMode) {
            closeForm();
        } else {
            onClose();
        }
    };

    const handleSubmit = (name: string) => {
        if (formMode === 'create') createList(name);
        if (formMode === 'rename' && currentList) renameList(currentList.id, name);
        closeForm();
    };

    return (
        <div id="gestione-liste" role="group" aria-label="Gestione Liste" onKeyDown={handleKeyDown} className="panel mb-3 p-3">
            <div className="grid grid-cols-2 gap-2 sm:flex">
                <button ref={createRef} type="button" aria-expanded={formMode === 'create'} onClick={() => setFormMode('create')} className="btn btn-primary col-span-2">
                    Crea Lista
                </button>
                <button ref={renameRef} type="button" aria-expanded={formMode === 'rename'} onClick={() => setFormMode('rename')} className="btn btn-secondary">
                    Rinomina Lista
                </button>
                <button type="button" onClick={requestDelete} className="btn btn-danger sm:ml-auto">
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
    );
};

export default ListManagementControls;

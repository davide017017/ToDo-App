import React, { useRef, useState } from 'react';
import { PencilIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import { TodoList } from '../../types';
import IconButton from '../UI/IconButton';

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
        <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-2 sm:flex-row">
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
        <div id="gestione-liste" role="group" aria-label="Gestione Liste" onKeyDown={handleKeyDown} className="panel mb-3 p-1.5">
            <div className="flex justify-between">
                <div className="flex gap-2">
                    <IconButton
                        ref={createRef}
                        label="Crea Lista"
                        Icon={PlusIcon}
                        variant="primary"
                        aria-expanded={formMode === 'create'}
                        onClick={() => setFormMode('create')}
                    />
                    <IconButton
                        ref={renameRef}
                        label="Rinomina Lista"
                        Icon={PencilIcon}
                        aria-expanded={formMode === 'rename'}
                        onClick={() => setFormMode('rename')}
                    />
                </div>
                <IconButton label="Elimina Lista" Icon={TrashIcon} variant="danger" tooltipSide="left" onClick={requestDelete} />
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

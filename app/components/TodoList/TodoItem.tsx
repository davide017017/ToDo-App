import React, { useEffect, useRef, useState } from 'react';
import { CheckIcon, PencilIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { TodoType } from '../../types';

interface TodoItemProps {
    todo: TodoType;
    isRemoving: boolean;
    toggleTodo: () => void;
    editTodo: (text: string) => void;
    requestDelete: () => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, isRemoving, toggleTodo, editTodo, requestDelete }) => {
    const [draft, setDraft] = useState<string | null>(null);
    const editButtonRef = useRef<HTMLButtonElement>(null);
    const shouldRestoreFocus = useRef(false);
    const isEditing = draft !== null;

    useEffect(() => {
        if (!isEditing && shouldRestoreFocus.current) {
            shouldRestoreFocus.current = false;
            editButtonRef.current?.focus();
        }
    }, [isEditing]);

    const stopEditing = () => {
        shouldRestoreFocus.current = true;
        setDraft(null);
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (!draft?.trim()) return;
        editTodo(draft);
        stopEditing();
    };

    if (isEditing) {
        return (
            <li className="rounded border border-slate-500 bg-white/80 p-2">
                <form onSubmit={handleSubmit} className="flex flex-wrap justify-end gap-2">
                    <input
                        type="text"
                        autoFocus
                        aria-label={`Modifica ${todo.text}`}
                        value={draft}
                        onChange={event => setDraft(event.target.value)}
                        onKeyDown={event => { if (event.key === 'Escape') stopEditing(); }}
                        className="field"
                    />
                    <button type="submit" disabled={!draft.trim()} className="btn btn-primary">
                        Salva
                    </button>
                    <button type="button" onClick={stopEditing} className="btn btn-secondary">
                        Annulla
                    </button>
                </form>
            </li>
        );
    }

    return (
        <li
            className={`flex items-start rounded border p-1 transition-[opacity,transform] duration-300
                ${todo.completed ? 'border-slate-300 bg-white/40' : 'border-slate-500 bg-white/70'}
                ${isRemoving ? 'opacity-0 translate-x-full' : ''}`}
        >
            <button
                type="button"
                onClick={toggleTodo}
                aria-pressed={todo.completed}
                aria-label={`Completata: ${todo.text}`}
                className="btn-icon"
            >
                <span className={`flex h-6 w-6 items-center justify-center rounded border-2 ${todo.completed ? 'border-blue-700 bg-blue-700' : 'border-slate-500 bg-white'}`}>
                    {todo.completed && <CheckIcon className="h-4 w-4 stroke-[3] text-white" aria-hidden="true" />}
                </span>
            </button>
            <span className={`min-w-0 flex-grow break-anywhere px-1 py-2 font-mono ${todo.completed ? 'text-slate-600 line-through' : 'text-slate-900'}`}>{todo.text}</span>
            <button ref={editButtonRef} type="button" onClick={() => setDraft(todo.text)} aria-label={`Modifica ${todo.text}`} className="btn-icon text-slate-700 hover:bg-slate-200">
                <PencilIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
                type="button"
                onClick={event => {
                    // Safari non dà il focus al clic: serve alla finestra per restituirlo qui.
                    event.currentTarget.focus();
                    requestDelete();
                }}
                disabled={isRemoving}
                aria-label={`Elimina ${todo.text}`}
                className="btn-icon text-red-700 hover:bg-red-100"
            >
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
        </li>
    );
};

export default TodoItem;

import React, { useEffect, useRef, useState } from 'react';
import { CheckIcon, PencilIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { TodoType } from '../../types';

interface TodoItemProps {
    todo: TodoType;
    index: number;
    isRemoving: boolean;
    toggleTodo: () => void;
    editTodo: (text: string) => void;
    deleteTodo: () => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, index, isRemoving, toggleTodo, editTodo, deleteTodo }) => {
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

    const rowColor = index % 2 === 0 ? 'bg-blue-50' : 'bg-blue-100';

    if (isEditing) {
        return (
            <li className={`p-3 rounded border border-gray-300 shadow-sm ${rowColor}`}>
                <form onSubmit={handleSubmit} className="flex flex-wrap justify-end gap-2">
                    <input
                        type="text"
                        autoFocus
                        aria-label={`Modifica ${todo.text}`}
                        value={draft}
                        onChange={event => setDraft(event.target.value)}
                        onKeyDown={event => { if (event.key === 'Escape') stopEditing(); }}
                        className="w-full p-2 rounded border border-gray-600 font-mono text-black"
                    />
                    <button type="submit" disabled={!draft.trim()} className="py-1 px-3 rounded-md bg-green-700 hover:bg-green-800 text-white text-sm font-medium disabled:bg-gray-600">
                        Salva
                    </button>
                    <button type="button" onClick={stopEditing} className="py-1 px-3 rounded-md bg-gray-300 hover:bg-gray-400 text-gray-800 text-sm font-medium">
                        Annulla
                    </button>
                </form>
            </li>
        );
    }

    return (
        <li
            className={`font-mono p-3 flex items-center justify-between rounded border shadow-sm hover:shadow-md transition-[opacity,transform] duration-300
                ${todo.completed ? 'bg-green-100 border-green-300' : `${rowColor} border-gray-300`}
                ${isRemoving ? 'opacity-0 translate-x-full' : ''}`}
        >
            <div className="flex items-start min-w-0 flex-grow">
                <button
                    type="button"
                    onClick={toggleTodo}
                    aria-pressed={todo.completed}
                    aria-label={`Completata: ${todo.text}`}
                    className="flex items-center justify-center w-7 h-7 rounded-full shrink-0"
                >
                    {todo.completed
                        ? <CheckIcon className="w-7 h-7 text-green-700" aria-hidden="true" />
                        : <span className="w-full h-full rounded-full border border-gray-600" />}
                </button>
                <span className={`px-2 min-w-0 flex-grow break-anywhere ${todo.completed ? 'text-gray-600 line-through' : 'text-gray-700'}`}>{todo.text}</span>
            </div>
            <button ref={editButtonRef} type="button" onClick={() => setDraft(todo.text)} aria-label={`Modifica ${todo.text}`} className="p-1 rounded text-blue-800 hover:text-blue-950 shrink-0">
                <PencilIcon className="w-5 h-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={deleteTodo} disabled={isRemoving} aria-label={`Elimina ${todo.text}`} className="p-1 rounded text-red-700 hover:text-red-900 shrink-0">
                <XMarkIcon className="w-6 h-6" aria-hidden="true" />
            </button>
        </li>
    );
};

export default TodoItem;

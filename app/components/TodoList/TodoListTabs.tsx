import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CheckIcon, EllipsisVerticalIcon, PencilIcon, PlusIcon, TrashIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { TodoList } from '../../types';
import { useDismiss } from '../../utils/useDismiss';
import IconButton from '../UI/IconButton';

interface ListNameFormProps {
    label: string;
    initialName?: string;
    onSubmit: (name: string) => void;
    onCancel: () => void;
}

const ListNameForm: React.FC<ListNameFormProps> = ({ label, initialName = '', onSubmit, onCancel }) => {
    const [name, setName] = useState(initialName);
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        formRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }, []);

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (name.trim()) onSubmit(name);
    };

    return (
        <form
            ref={formRef}
            onSubmit={handleSubmit}
            onKeyDown={event => { if (event.key === 'Escape') onCancel(); }}
            className="tab-active items-center pl-1"
        >
            <div className="w-32 sm:w-48">
                <input
                    type="text"
                    autoFocus
                    aria-label={label}
                    placeholder="Nome…"
                    value={name}
                    onChange={event => setName(event.target.value)}
                    className="field focus-inset"
                />
            </div>
            <button type="submit" aria-label="Salva il nome" className="btn-icon focus-inset text-blue-700 hover:bg-slate-200">
                <CheckIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" aria-label="Annulla" onClick={onCancel} className="btn-icon focus-inset text-slate-700 hover:bg-slate-200">
                <XMarkIcon className="h-5 w-5" aria-hidden="true" />
            </button>
        </form>
    );
};

interface TodoListTabsProps {
    todoLists: TodoList[];
    currentListId: string | null;
    selectList: (listId: string) => void;
    createList: (name: string) => void;
    renameList: (listId: string, name: string) => void;
    requestDelete: () => void;
}

const TodoListTabs: React.FC<TodoListTabsProps> = ({ todoLists, currentListId, selectList, createList, renameList, requestDelete }) => {
    const [formMode, setFormMode] = useState<'create' | 'rename' | null>(null);
    // Posizione orizzontale del menu; null quando è chiuso.
    const [menuLeft, setMenuLeft] = useState<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const currentTabRef = useRef<HTMLDivElement>(null);
    const currentNameRef = useRef<HTMLButtonElement>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const createButtonRef = useRef<HTMLButtonElement>(null);
    const previousListId = useRef(currentListId);
    const shouldFocusMenuButton = useRef(false);
    const isMenuOpen = menuLeft !== null;

    const closeMenu = useCallback((reason: 'escape' | 'outside') => {
        setMenuLeft(null);
        if (reason === 'escape') menuButtonRef.current?.focus();
    }, []);
    useDismiss(containerRef, isMenuOpen, closeMenu);

    // Dopo una creazione o un'eliminazione il focus passa alla nuova linguetta attiva.
    useEffect(() => {
        currentTabRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        if (previousListId.current && document.activeElement === document.body) currentNameRef.current?.focus();
        previousListId.current = currentListId;
    }, [currentListId]);

    useEffect(() => {
        if (formMode === null && shouldFocusMenuButton.current) menuButtonRef.current?.focus();
        shouldFocusMenuButton.current = false;
    }, [formMode]);

    useEffect(() => {
        if (isMenuOpen) menuRef.current?.querySelector('button')?.focus();
    }, [isMenuOpen]);

    const toggleMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
        const containerLeft = containerRef.current?.getBoundingClientRect().left ?? 0;
        const buttonLeft = event.currentTarget.getBoundingClientRect().left;
        setMenuLeft(isMenuOpen ? null : buttonLeft - containerLeft);
    };

    const closeRename = () => {
        shouldFocusMenuButton.current = true;
        setFormMode(null);
    };

    const cancelCreate = () => {
        createButtonRef.current?.focus();
        setFormMode(null);
    };

    return (
        <div
            ref={containerRef}
            onMouseDown={event => {
                const target = event.target as Node;
                if (!menuRef.current?.contains(target) && !menuButtonRef.current?.contains(target)) setMenuLeft(null);
            }}
            className="relative -mb-[var(--sheet-border)] flex items-end gap-1"
        >
            {/* Il contenitore è ribaltato: il margine superiore delle linguette finisce in basso. */}
            <nav
                aria-label="Liste"
                onScroll={() => setMenuLeft(null)}
                className="tabs-scroll flex min-w-0 items-start gap-1 overflow-x-auto overflow-y-hidden pb-1"
            >
                {todoLists.map(list => {
                    if (list.id !== currentListId) {
                        return (
                            <button
                                key={list.id}
                                type="button"
                                title={list.name}
                                onClick={() => {
                                    setFormMode(null);
                                    selectList(list.id);
                                }}
                                className="focus-inset focus-on-dark mt-[var(--sheet-border)] h-10 max-w-[9rem] shrink-0 truncate rounded-t bg-[rgba(11,16,38,0.5)] px-3 text-sm font-medium text-white hover:bg-[rgba(11,16,38,0.8)] sm:max-w-[12rem]"
                            >
                                {list.name}
                            </button>
                        );
                    }
                    if (formMode === 'rename') {
                        return (
                            <ListNameForm
                                key={list.id}
                                label="Nuovo nome della lista"
                                initialName={list.name}
                                onSubmit={name => {
                                    renameList(list.id, name);
                                    closeRename();
                                }}
                                onCancel={closeRename}
                            />
                        );
                    }
                    return (
                        <div key={list.id} ref={currentTabRef} className="tab-active">
                            <button
                                ref={currentNameRef}
                                type="button"
                                aria-current="true"
                                title={list.name}
                                onClick={() => setFormMode(null)}
                                className="focus-inset max-w-[9rem] truncate rounded-t pl-3 pr-1 text-sm font-medium sm:max-w-[12rem]"
                            >
                                {list.name}
                            </button>
                            <button
                                ref={menuButtonRef}
                                type="button"
                                aria-label={`Opzioni della lista ${list.name}`}
                                aria-expanded={isMenuOpen}
                                onClick={toggleMenu}
                                className="btn-icon focus-inset self-center text-slate-700 hover:bg-slate-200"
                            >
                                <EllipsisVerticalIcon className="h-5 w-5" aria-hidden="true" />
                            </button>
                        </div>
                    );
                })}
                {formMode === 'create' && (
                    <ListNameForm
                        label="Nome nuova lista"
                        onSubmit={name => {
                            createList(name);
                            setFormMode(null);
                        }}
                        onCancel={cancelCreate}
                    />
                )}
            </nav>
            <button
                ref={createButtonRef}
                type="button"
                aria-label="Crea Lista"
                title="Crea Lista"
                onClick={() => {
                    setMenuLeft(null);
                    setFormMode('create');
                }}
                className="focus-inset focus-on-dark mb-[var(--sheet-border)] flex h-10 w-10 shrink-0 items-center justify-center rounded-t bg-[rgba(11,16,38,0.5)] text-white hover:bg-[rgba(11,16,38,0.8)]"
            >
                <PlusIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            {/* Fuori dal contenitore che scorre, così non viene tagliato. */}
            {isMenuOpen && (
                <div
                    ref={menuRef}
                    role="group"
                    aria-label="Opzioni della lista"
                    style={{ left: `clamp(0px, ${menuLeft}px, calc(100% - 7rem))` }}
                    className="panel absolute top-full z-10 mt-1 flex gap-1 p-1 shadow-lg"
                >
                    <IconButton
                        label="Rinomina Lista"
                        Icon={PencilIcon}
                        onClick={() => {
                            setMenuLeft(null);
                            setFormMode('rename');
                        }}
                    />
                    <IconButton
                        label="Elimina Lista"
                        Icon={TrashIcon}
                        variant="danger"
                        tooltipSide="top-end"
                        onClick={() => {
                            // La finestra di conferma restituisce il focus a questo pulsante.
                            menuButtonRef.current?.focus();
                            setMenuLeft(null);
                            requestDelete();
                        }}
                    />
                </div>
            )}
        </div>
    );
};

export default TodoListTabs;

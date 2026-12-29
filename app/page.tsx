'use client'

import React, { useEffect, useReducer, useRef, useState } from 'react';
import { Cog6ToothIcon } from '@heroicons/react/24/outline';
import { v4 as uuidv4 } from 'uuid';
import FilterControls from './components/Filter/FilterControls';
import SortControls from './components/Sort/SortControls';
import EmptyListMessage from './components/TodoList/EmptyListMessage';
import ListManagementControls from './components/TodoList/ListManagementControls';
import TodoInput from './components/TodoList/TodoInput';
import TodoItem from './components/TodoList/TodoItem';
import TodoListTabs from './components/TodoList/TodoListTabs';
import ConfirmationDialog from './components/UI/ConfirmationDialog';
import { SortOrderType, StatusFilterType } from './types';
import { loadLists, saveLists } from './utils/storage';
import { initialState, todoReducer } from './utils/todoReducer';
import { getFilteredTodos, getSortedTodos } from './utils/todoUtils';

const REMOVE_ANIMATION_MS = 300;

export default function Page() {
    const [{ lists, currentListId, isLoaded }, dispatch] = useReducer(todoReducer, initialState);
    const [removingIds, setRemovingIds] = useState<string[]>([]);
    const [sortOrder, setSortOrder] = useState<SortOrderType>('recent');
    const [statusFilter, setStatusFilter] = useState<StatusFilterType>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [isManagingLists, setIsManagingLists] = useState(false);
    const [isDeletingList, setIsDeletingList] = useState(false);
    const [hasSaveError, setHasSaveError] = useState(false);
    const todoListRef = useRef<HTMLUListElement>(null);
    const manageButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        dispatch({ type: 'load', lists: loadLists(localStorage), fallbackId: uuidv4() });
    }, []);

    useEffect(() => {
        if (isLoaded) setHasSaveError(!saveLists(localStorage, lists));
    }, [isLoaded, lists]);

    const currentList = lists.find(list => list.id === currentListId);
    const todos = currentList?.todos ?? [];
    const completedCount = todos.filter(todo => todo.completed).length;
    const displayedTodos = getFilteredTodos(getSortedTodos(todos, sortOrder), statusFilter, searchTerm);

    const addTodo = (text: string) => {
        if (!currentList) return;
        const todo = { id: uuidv4(), text, completed: false, createdAt: Date.now() };
        dispatch({ type: 'addTodo', listId: currentList.id, todo });
    };

    const deleteTodo = (listId: string, todoId: string) => {
        setRemovingIds(ids => [...ids, todoId]);
        setTimeout(() => {
            dispatch({ type: 'deleteTodo', listId, todoId });
            setRemovingIds(ids => ids.filter(id => id !== todoId));
            if (document.activeElement === document.body) todoListRef.current?.focus({ preventScroll: true });
        }, REMOVE_ANIMATION_MS);
    };

    const deleteCurrentList = () => {
        if (currentList) dispatch({ type: 'deleteList', listId: currentList.id, fallbackId: uuidv4() });
        setIsDeletingList(false);
    };

    const closeListManagement = () => {
        setIsManagingLists(false);
        manageButtonRef.current?.focus();
    };

    return (
        <>
            <div className="flex items-end gap-3">
                <TodoListTabs
                    todoLists={lists}
                    currentListId={currentListId}
                    selectList={listId => dispatch({ type: 'selectList', listId })}
                />
                <button
                    ref={manageButtonRef}
                    type="button"
                    aria-expanded={isManagingLists}
                    aria-controls="gestione-liste"
                    onClick={() => setIsManagingLists(isOpen => !isOpen)}
                    onKeyDown={event => { if (event.key === 'Escape') setIsManagingLists(false); }}
                    className="btn btn-secondary focus-on-dark mb-1"
                >
                    <Cog6ToothIcon className="h-5 w-5" aria-hidden="true" />
                    <span><span className="sr-only sm:not-sr-only">Gestione </span>Liste</span>
                </button>
            </div>
            <div className="paper rounded-b p-2 sm:p-4">
                {isManagingLists && (
                    <ListManagementControls
                        currentList={currentList}
                        createList={name => dispatch({ type: 'createList', listId: uuidv4(), name })}
                        renameList={(listId, name) => dispatch({ type: 'renameList', listId, name })}
                        requestDelete={() => setIsDeletingList(true)}
                        onClose={closeListManagement}
                    />
                )}
                <TodoInput addTodo={addTodo} isDisabled={!isLoaded} />
                <div className="mt-2 mb-4 flex items-start justify-between">
                    <SortControls sortOrder={sortOrder} setSortOrder={setSortOrder} />
                    <FilterControls
                        statusFilter={statusFilter}
                        setStatusFilter={setStatusFilter}
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                    />
                </div>
                {hasSaveError && (
                    <p role="alert" className="mb-3 rounded border border-red-700 p-2 bg-red-50 text-red-800 text-sm">
                        Il browser non permette di salvare: le modifiche andranno perse alla chiusura della pagina.
                    </p>
                )}
                <p role="status" className="mb-2 text-center text-sm font-medium text-gray-800">
                    {todos.length > 0 && (
                        <span className="inline-block px-3 py-1 rounded-full bg-white border border-gray-400">
                            {completedCount} di {todos.length} {todos.length === 1 ? 'completata' : 'completate'}
                        </span>
                    )}
                </p>
                {isLoaded && displayedTodos.length === 0 && (
                    <EmptyListMessage hasTodos={todos.length > 0} searchTerm={searchTerm} />
                )}
                <ul ref={todoListRef} tabIndex={-1} aria-label="Attività">
                    {displayedTodos.map((todo, index) => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            index={index}
                            isRemoving={removingIds.includes(todo.id)}
                            toggleTodo={() => currentList && dispatch({ type: 'toggleTodo', listId: currentList.id, todoId: todo.id })}
                            editTodo={text => currentList && dispatch({ type: 'editTodo', listId: currentList.id, todoId: todo.id, text })}
                            deleteTodo={() => currentList && deleteTodo(currentList.id, todo.id)}
                        />
                    ))}
                </ul>
            </div>
            {isDeletingList && currentList && (
                <ConfirmationDialog
                    listName={currentList.name}
                    onConfirm={deleteCurrentList}
                    onCancel={() => setIsDeletingList(false)}
                />
            )}
        </>
    );
}

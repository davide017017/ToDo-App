'use client'

import React, { useEffect, useReducer, useRef, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import FilterControls from './components/Filter/FilterControls';
import SortControls from './components/Sort/SortControls';
import EmptyListMessage from './components/TodoList/EmptyListMessage';
import TodoInput from './components/TodoList/TodoInput';
import TodoItem from './components/TodoList/TodoItem';
import TodoListTabs from './components/TodoList/TodoListTabs';
import ConfirmationDialog from './components/UI/ConfirmationDialog';
import { SortOrderType, StatusFilterType, TodoType } from './types';
import { loadLists, saveLists } from './utils/storage';
import { initialState, todoReducer } from './utils/todoReducer';
import { getFilteredTodos, getSortedTodos } from './utils/todoUtils';

const REMOVE_ANIMATION_MS = 300;
const MAX_CONFIRM_TEXT_LENGTH = 80;

const truncate = (text: string): string => {
    const characters = Array.from(text);
    return characters.length > MAX_CONFIRM_TEXT_LENGTH ? `${characters.slice(0, MAX_CONFIRM_TEXT_LENGTH).join('').trimEnd()}…` : text;
};

export default function Page() {
    const [{ lists, currentListId, isLoaded }, dispatch] = useReducer(todoReducer, initialState);
    const [removingIds, setRemovingIds] = useState<string[]>([]);
    const [sortOrder, setSortOrder] = useState<SortOrderType>('recent');
    const [statusFilter, setStatusFilter] = useState<StatusFilterType>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [isDeletingList, setIsDeletingList] = useState(false);
    const [todoToDelete, setTodoToDelete] = useState<TodoType | null>(null);
    const [hasSaveError, setHasSaveError] = useState(false);
    const todoListRef = useRef<HTMLUListElement>(null);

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

    const confirmDeleteTodo = () => {
        if (currentList && todoToDelete) deleteTodo(currentList.id, todoToDelete.id);
        setTodoToDelete(null);
    };

    const deleteCurrentList = () => {
        if (currentList) dispatch({ type: 'deleteList', listId: currentList.id, fallbackId: uuidv4() });
        setIsDeletingList(false);
    };

    return (
        <>
            <TodoListTabs
                todoLists={lists}
                currentListId={currentListId}
                selectList={listId => dispatch({ type: 'selectList', listId })}
                createList={name => dispatch({ type: 'createList', listId: uuidv4(), name })}
                renameList={(listId, name) => dispatch({ type: 'renameList', listId, name })}
                requestDelete={() => setIsDeletingList(true)}
            />
            <div className="paper rounded-b p-2 sm:p-4">
                <TodoInput addTodo={addTodo} isDisabled={!isLoaded} />
                <div className="my-3 flex flex-wrap justify-between gap-2">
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
                <div className="flex items-center gap-3">
                    <p role="status" className="text-sm font-medium text-slate-800">
                        {todos.length > 0 && (
                            <span className="mb-3 inline-block rounded border border-slate-400 bg-white px-2 py-1">
                                {completedCount} di {todos.length} {todos.length === 1 ? 'completata' : 'completate'}
                            </span>
                        )}
                    </p>
                    {todos.length > 0 && (
                        <div aria-hidden="true" className="mb-3 h-2 flex-grow border border-slate-500 bg-white">
                            <div
                                className="h-full bg-blue-700 transition-[width] duration-300"
                                style={{ width: `${(completedCount / todos.length) * 100}%` }}
                            />
                        </div>
                    )}
                </div>
                {isLoaded && displayedTodos.length === 0 && (
                    <EmptyListMessage hasTodos={todos.length > 0} searchTerm={searchTerm} />
                )}
                <ul ref={todoListRef} tabIndex={-1} aria-label="Attività" className="space-y-2 overflow-x-clip">
                    {displayedTodos.map(todo => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            isRemoving={removingIds.includes(todo.id)}
                            toggleTodo={() => currentList && dispatch({ type: 'toggleTodo', listId: currentList.id, todoId: todo.id })}
                            editTodo={text => currentList && dispatch({ type: 'editTodo', listId: currentList.id, todoId: todo.id, text })}
                            requestDelete={() => setTodoToDelete(todo)}
                        />
                    ))}
                </ul>
            </div>
            {isDeletingList && currentList && (
                <ConfirmationDialog onConfirm={deleteCurrentList} onCancel={() => setIsDeletingList(false)}>
                    Sei sicuro di voler eliminare la lista <strong>{currentList.name}</strong>? Questa azione è irreversibile.
                </ConfirmationDialog>
            )}
            {todoToDelete && (
                <ConfirmationDialog onConfirm={confirmDeleteTodo} onCancel={() => setTodoToDelete(null)}>
                    Sei sicuro di voler eliminare l&apos;attività <strong>{truncate(todoToDelete.text)}</strong>? Questa azione è irreversibile.
                </ConfirmationDialog>
            )}
        </>
    );
}

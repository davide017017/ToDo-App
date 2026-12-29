import { TodoList, TodoType } from '../types';
import { createDefaultList } from './storage';

export type TodoState = {
    lists: TodoList[];
    currentListId: string | null;
    isLoaded: boolean;
};

export type TodoAction =
    | { type: 'load'; lists: TodoList[]; fallbackId: string }
    | { type: 'selectList'; listId: string }
    | { type: 'createList'; listId: string; name: string }
    | { type: 'renameList'; listId: string; name: string }
    | { type: 'deleteList'; listId: string; fallbackId: string }
    | { type: 'addTodo'; listId: string; todo: TodoType }
    | { type: 'editTodo'; listId: string; todoId: string; text: string }
    | { type: 'toggleTodo'; listId: string; todoId: string }
    | { type: 'deleteTodo'; listId: string; todoId: string };

export const initialState: TodoState = { lists: [], currentListId: null, isLoaded: false };

const updateList = (state: TodoState, listId: string, update: (list: TodoList) => TodoList): TodoState => ({
    ...state,
    lists: state.lists.map(list => (list.id === listId ? update(list) : list)),
});

const updateTodo = (state: TodoState, listId: string, todoId: string, update: (todo: TodoType) => TodoType): TodoState =>
    updateList(state, listId, list => ({
        ...list,
        todos: list.todos.map(todo => (todo.id === todoId ? update(todo) : todo)),
    }));

// Garantisce che esista sempre almeno una lista e che quella selezionata sia valida.
const withValidSelection = (state: TodoState, fallbackId: string): TodoState => {
    const lists = state.lists.length > 0 ? state.lists : [createDefaultList(fallbackId)];
    const isSelectionValid = lists.some(list => list.id === state.currentListId);
    return { ...state, lists, currentListId: isSelectionValid ? state.currentListId : lists[0].id };
};

export const todoReducer = (state: TodoState, action: TodoAction): TodoState => {
    switch (action.type) {
        case 'load':
            return withValidSelection({ ...state, lists: action.lists, isLoaded: true }, action.fallbackId);
        case 'selectList':
            return { ...state, currentListId: action.listId };
        case 'createList': {
            const name = action.name.trim();
            if (!name) return state;
            return {
                ...state,
                lists: [...state.lists, { id: action.listId, name, todos: [] }],
                currentListId: action.listId,
            };
        }
        case 'renameList': {
            const name = action.name.trim();
            return name ? updateList(state, action.listId, list => ({ ...list, name })) : state;
        }
        case 'deleteList':
            return withValidSelection(
                { ...state, lists: state.lists.filter(list => list.id !== action.listId) },
                action.fallbackId,
            );
        case 'addTodo': {
            const text = action.todo.text.trim();
            if (!text) return state;
            return updateList(state, action.listId, list => ({ ...list, todos: [...list.todos, { ...action.todo, text }] }));
        }
        case 'editTodo': {
            const text = action.text.trim();
            return text ? updateTodo(state, action.listId, action.todoId, todo => ({ ...todo, text })) : state;
        }
        case 'toggleTodo':
            return updateTodo(state, action.listId, action.todoId, todo => ({ ...todo, completed: !todo.completed }));
        case 'deleteTodo':
            return updateList(state, action.listId, list => ({
                ...list,
                todos: list.todos.filter(todo => todo.id !== action.todoId),
            }));
    }
};

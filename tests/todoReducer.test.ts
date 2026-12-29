import { describe, expect, it } from 'vitest';
import { DEFAULT_LIST_NAME } from '../app/utils/storage';
import { initialState, todoReducer, TodoAction, TodoState } from '../app/utils/todoReducer';

const todo = (id: string) => ({ id, text: id, completed: false, createdAt: 1 });
const run = (state: TodoState, ...actions: TodoAction[]) => actions.reduce(todoReducer, state);

const loaded = run(initialState, {
    type: 'load',
    lists: [
        { id: 'A', name: 'A', todos: [todo('pane'), todo('olio'), todo('uova')] },
        { id: 'B', name: 'B', todos: [] },
    ],
    fallbackId: 'nuova',
});

describe('selezione della lista', () => {
    it('dopo il caricamento seleziona la prima lista', () => {
        expect(loaded.currentListId).toBe('A');
    });

    it('senza liste ne crea una predefinita', () => {
        const state = run(initialState, { type: 'load', lists: [], fallbackId: 'nuova' });
        expect(state.lists).toEqual([{ id: 'nuova', name: DEFAULT_LIST_NAME, todos: [] }]);
        expect(state.currentListId).toBe('nuova');
    });
});

describe('eliminazioni', () => {
    it('due eliminazioni e un\'aggiunta ravvicinate non si annullano', () => {
        const state = run(
            loaded,
            { type: 'deleteTodo', listId: 'A', todoId: 'pane' },
            { type: 'addTodo', listId: 'A', todo: todo('latte') },
            { type: 'deleteTodo', listId: 'A', todoId: 'olio' },
        );
        expect(state.lists[0].todos.map(({ id }) => id)).toEqual(['uova', 'latte']);
    });

    it('eliminata la lista corrente seleziona un\'altra lista', () => {
        const state = run(loaded, { type: 'deleteList', listId: 'A', fallbackId: 'nuova' });
        expect(state.currentListId).toBe('B');
    });

    it('eliminata l\'ultima lista ne crea una utilizzabile', () => {
        const state = run(
            loaded,
            { type: 'deleteList', listId: 'A', fallbackId: 'x' },
            { type: 'deleteList', listId: 'B', fallbackId: 'nuova' },
            { type: 'addTodo', listId: 'nuova', todo: todo('latte') },
        );
        expect(state.currentListId).toBe('nuova');
        expect(state.lists[0].todos).toHaveLength(1);
    });
});

describe('modifiche', () => {
    it('modifica il testo e ignora quello vuoto', () => {
        const state = run(
            loaded,
            { type: 'editTodo', listId: 'A', todoId: 'pane', text: ' pane integrale ' },
            { type: 'editTodo', listId: 'A', todoId: 'olio', text: '   ' },
        );
        expect(state.lists[0].todos.map(({ text }) => text)).toEqual(['pane integrale', 'olio', 'uova']);
    });
});

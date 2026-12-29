import { describe, expect, it } from 'vitest';
import { getFilteredTodos, getSortedTodos } from '../app/utils/todoUtils';

const todos = [
    { id: '1', text: 'Pane', completed: true, createdAt: 1 },
    { id: '2', text: 'èclair', completed: false, createdAt: 2 },
    { id: '3', text: 'Olio', completed: false, createdAt: 3 },
];
const ids = (items: { id: string }[]) => items.map(item => item.id).join('');

describe('filtri', () => {
    it('filtra per stato', () => {
        expect(ids(getFilteredTodos(todos, 'all', ''))).toBe('123');
        expect(ids(getFilteredTodos(todos, 'incomplete', ''))).toBe('23');
        expect(ids(getFilteredTodos(todos, 'completed', ''))).toBe('1');
    });

    it('unisce stato e ricerca, senza distinguere le maiuscole', () => {
        expect(ids(getFilteredTodos(todos, 'all', ' OLI '))).toBe('3');
        expect(ids(getFilteredTodos(todos, 'completed', 'oli'))).toBe('');
    });
});

describe('ordinamento', () => {
    it('ordina per data e per testo senza modificare l\'originale', () => {
        expect(ids(getSortedTodos(todos, 'recent'))).toBe('321');
        expect(ids(getSortedTodos(todos, 'oldest'))).toBe('123');
        expect(ids(getSortedTodos(todos, 'alphaAsc'))).toBe('231');
        expect(ids(getSortedTodos(todos, 'alphaDesc'))).toBe('132');
        expect(ids(todos)).toBe('123');
    });
});

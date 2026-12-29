import { SortOrderType, StatusFilterType, TodoType } from '../types';

export const getSortedTodos = (todos: TodoType[], sortOrder: SortOrderType): TodoType[] => {
    const sortedTodos = [...todos];

    switch (sortOrder) {
        case 'alphaAsc':
            return sortedTodos.sort((a, b) => a.text.localeCompare(b.text, 'it'));
        case 'alphaDesc':
            return sortedTodos.sort((a, b) => b.text.localeCompare(a.text, 'it'));
        case 'recent':
            return sortedTodos.sort((a, b) => b.createdAt - a.createdAt);
        case 'oldest':
            return sortedTodos.sort((a, b) => a.createdAt - b.createdAt);
    }
};

export const getFilteredTodos = (todos: TodoType[], status: StatusFilterType, searchTerm: string): TodoType[] => {
    const search = searchTerm.trim().toLowerCase();

    return todos.filter(todo => {
        if (status === 'completed' && !todo.completed) return false;
        if (status === 'incomplete' && todo.completed) return false;
        return todo.text.toLowerCase().includes(search);
    });
};

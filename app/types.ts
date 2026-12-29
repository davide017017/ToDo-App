export type TodoType = {
    id: string;
    text: string;
    completed: boolean;
    createdAt: number;
};

export type TodoList = {
    id: string;
    name: string;
    todos: TodoType[];
};

export type SortOrderType = 'alphaAsc' | 'alphaDesc' | 'recent' | 'oldest';

export type StatusFilterType = 'all' | 'incomplete' | 'completed';

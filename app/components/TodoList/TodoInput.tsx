import React, { useState } from 'react';

interface TodoInputProps {
    addTodo: (text: string) => void;
    isDisabled: boolean;
}

const TodoInput: React.FC<TodoInputProps> = ({ addTodo, isDisabled }) => {
    const [text, setText] = useState('');

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (isDisabled || !text.trim()) return;
        addTodo(text);
        setText('');
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2">
            <input
                type="text"
                aria-label="Nuova attività"
                placeholder="Aggiungi una nuova attività..."
                value={text}
                onChange={event => setText(event.target.value)}
                className="min-w-0 flex-grow p-3 border border-black rounded text-black text-sm bg-gradient-to-b from-blue-50 to-blue-200 placeholder-gray-800"
            />
            <button type="submit" className="shrink-0 px-3 rounded border border-black bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium">
                Aggiungi
            </button>
        </form>
    );
};

export default TodoInput;

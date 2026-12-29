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
                placeholder="Nuova attività…"
                value={text}
                onChange={event => setText(event.target.value)}
                className="field"
            />
            <button type="submit" className="btn btn-primary">
                Aggiungi
            </button>
        </form>
    );
};

export default TodoInput;

import React, { useEffect, useRef } from 'react';
import { TodoList } from '../../types';

interface TodoListTabsProps {
    todoLists: TodoList[];
    currentListId: string | null;
    selectList: (listId: string) => void;
}

const TodoListTabs: React.FC<TodoListTabsProps> = ({ todoLists, currentListId, selectList }) => {
    const currentRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        currentRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }, [currentListId]);

    return (
        <nav aria-label="Liste" className="tabs-scroll flex min-w-0 flex-grow items-start gap-1 overflow-x-auto overflow-y-hidden pb-1">
            {todoLists.map(list => {
                const isCurrent = list.id === currentListId;
                return (
                    <button
                        key={list.id}
                        ref={isCurrent ? currentRef : undefined}
                        type="button"
                        aria-current={isCurrent ? 'true' : undefined}
                        onClick={() => selectList(list.id)}
                        title={list.name}
                        className={`focus-inset max-w-[9rem] sm:max-w-[12rem] shrink-0 truncate rounded-t px-3 text-sm font-medium ${isCurrent
                            ? 'h-11 bg-white text-slate-900'
                            : 'focus-on-dark h-10 bg-white/10 text-blue-100 hover:bg-white/20 hover:text-white'}`}
                    >
                        {list.name}
                    </button>
                );
            })}
        </nav>
    );
};

export default TodoListTabs;

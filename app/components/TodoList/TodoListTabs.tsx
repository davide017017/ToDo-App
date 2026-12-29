import React, { useEffect, useRef } from 'react';
import { ArrowDownIcon } from '@heroicons/react/24/outline';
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
        <nav aria-label="Liste" className="tabs-scrollbar flex min-h-[3.75rem] border-b border-black overflow-x-auto overflow-y-hidden whitespace-nowrap">
            {todoLists.map(list => {
                const isCurrent = list.id === currentListId;
                return (
                    <button
                        key={list.id}
                        ref={isCurrent ? currentRef : undefined}
                        type="button"
                        aria-current={isCurrent ? 'true' : undefined}
                        onClick={() => selectList(list.id)}
                        className={`px-4 py-2 -mb-px m-2 font-medium shrink-0 rounded-t-md flex items-center focus-inset ${isCurrent
                            ? 'text-black bg-gray-50 shadow-md border-b-4 border-blue-500'
                            : 'focus-on-dark text-white bg-gray-700 border-b-2 border-transparent hover:border-gray-300 hover:bg-gray-200 hover:text-gray-900'}`}
                    >
                        {list.name}
                        {isCurrent && <ArrowDownIcon className="h-4 w-4 ml-1 text-blue-600" aria-hidden="true" />}
                    </button>
                );
            })}
        </nav>
    );
};

export default TodoListTabs;

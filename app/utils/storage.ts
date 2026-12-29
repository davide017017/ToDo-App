import { v4 as uuidv4 } from 'uuid';
import { TodoList, TodoType } from '../types';

export const STORAGE_KEY = 'todoListsApp017';
export const BACKUP_KEY = `${STORAGE_KEY}-backup`;
export const DEFAULT_LIST_NAME = 'Lista Predefinita';

// Chiavi usate dalle prime versioni: si leggono solo se manca quella attuale.
const LEGACY_LISTS_KEYS = ['todoLists', 'todos-app-lists-key'];
const LEGACY_TODOS_KEY = 'todos';

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;
type ParseResult = { lists: TodoList[]; damaged: boolean };

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null && !Array.isArray(value);

const parseJson = (raw: string): unknown => {
    try {
        return JSON.parse(raw);
    } catch {
        return undefined;
    }
};

export const createDefaultList = (id: string = uuidv4()): TodoList => ({ id, name: DEFAULT_LIST_NAME, todos: [] });

// Recupera gli elementi leggibili; "damaged" segnala che qualcosa è stato scartato o corretto.
export const parseLists = (value: unknown): ParseResult => {
    if (!Array.isArray(value)) return { lists: [], damaged: true };

    let damaged = false;
    const usedIds = new Set<string>();
    const readId = (id: unknown): string => {
        const validId = typeof id === 'string' && id !== '' && !usedIds.has(id) ? id : uuidv4();
        if (validId !== id) damaged = true;
        usedIds.add(validId);
        return validId;
    };

    const readTodo = (todo: unknown, index: number): TodoType[] => {
        if (!isRecord(todo) || typeof todo.text !== 'string') {
            damaged = true;
            return [];
        }
        const hasDate = typeof todo.createdAt === 'number' && Number.isFinite(todo.createdAt);
        return [{
            id: readId(todo.id),
            text: todo.text,
            completed: todo.completed === true,
            createdAt: hasDate ? (todo.createdAt as number) : index + 1,
        }];
    };

    const lists = value.flatMap((list): TodoList[] => {
        if (!isRecord(list) || (typeof list.name !== 'string' && !Array.isArray(list.todos))) {
            damaged = true;
            return [];
        }
        if (typeof list.name !== 'string' || !Array.isArray(list.todos)) damaged = true;
        return [{
            id: readId(list.id),
            name: typeof list.name === 'string' && list.name.trim() ? list.name : DEFAULT_LIST_NAME,
            todos: Array.isArray(list.todos) ? list.todos.flatMap(readTodo) : [],
        }];
    });

    return { lists, damaged };
};

const loadLegacyLists = (storage: StorageLike): TodoList[] => {
    for (const key of LEGACY_LISTS_KEYS) {
        const { lists } = parseLists(parseJson(storage.getItem(key) ?? ''));
        if (lists.length > 0) return lists;
    }
    const todos = parseJson(storage.getItem(LEGACY_TODOS_KEY) ?? '');
    if (!Array.isArray(todos) || todos.length === 0) return [];
    return parseLists([{ ...createDefaultList(), todos }]).lists;
};

export const loadLists = (storage: StorageLike): TodoList[] => {
    try {
        const raw = storage.getItem(STORAGE_KEY);
        if (raw === null) return loadLegacyLists(storage);

        const { lists, damaged } = parseLists(parseJson(raw));
        if (damaged) storage.setItem(BACKUP_KEY, raw);
        return lists;
    } catch {
        return [];
    }
};

export const saveLists = (storage: StorageLike, lists: TodoList[]): boolean => {
    try {
        storage.setItem(STORAGE_KEY, JSON.stringify(lists));
        return true;
    } catch {
        return false;
    }
};

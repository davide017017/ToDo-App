import { describe, expect, it } from 'vitest';
import { BACKUP_KEY, DEFAULT_LIST_NAME, loadLists, saveLists, STORAGE_KEY } from '../app/utils/storage';

const createStorage = (initial: Record<string, string> = {}) => {
    const data = new Map(Object.entries(initial));
    return {
        getItem: (key: string) => data.get(key) ?? null,
        setItem: (key: string, value: string) => { data.set(key, value); },
    };
};

const lists = [{
    id: 'spesa',
    name: 'Spesa',
    todos: [{ id: 'pane', text: 'Pane', completed: true, createdAt: 1 }],
}];

describe('salvataggio delle liste', () => {
    it('rilegge ciò che ha salvato con la chiave e il formato esistenti', () => {
        const storage = createStorage();
        expect(saveLists(storage, lists)).toBe(true);
        expect(storage.getItem('todoListsApp017')).toBe(JSON.stringify(lists));
        expect(loadLists(storage)).toEqual(lists);
        expect(storage.getItem(BACKUP_KEY)).toBeNull();
    });

    it.each(['xxx', '{}', 'null', '5', '[null]'])('non si blocca con dati non validi: %s', raw => {
        const storage = createStorage({ [STORAGE_KEY]: raw });
        expect(loadLists(storage)).toEqual([]);
        expect(storage.getItem(BACKUP_KEY)).toBe(raw);
    });

    it('recupera gli elementi validi da dati danneggiati in parte', () => {
        const damaged = [null, { ...lists[0], todos: [...lists[0].todos, 7, { id: 'x' }] }];
        const storage = createStorage({ [STORAGE_KEY]: JSON.stringify(damaged) });
        expect(loadLists(storage)).toEqual(lists);
    });

    it('sostituisce gli id duplicati', () => {
        const storage = createStorage({ [STORAGE_KEY]: JSON.stringify([lists[0], { ...lists[0], todos: [] }]) });
        const ids = loadLists(storage).map(list => list.id);
        expect(new Set(ids).size).toBe(2);
    });

    it('legge le chiavi delle prime versioni se manca quella attuale', () => {
        const oldTodo = { id: 'latte', text: 'Latte', completed: false };
        const fromLists = loadLists(createStorage({ todoLists: JSON.stringify([{ id: 'a', name: 'Vecchia', todos: [oldTodo] }]) }));
        expect(fromLists).toEqual([{ id: 'a', name: 'Vecchia', todos: [{ ...oldTodo, createdAt: 1 }] }]);

        const fromTodos = loadLists(createStorage({ todos: JSON.stringify([oldTodo]) }));
        expect(fromTodos).toMatchObject([{ name: DEFAULT_LIST_NAME, todos: [oldTodo] }]);
    });

    it('segnala quando il browser rifiuta il salvataggio', () => {
        const storage = { getItem: () => null, setItem: () => { throw new Error('spazio esaurito'); } };
        expect(saveLists(storage, lists)).toBe(false);
    });
});

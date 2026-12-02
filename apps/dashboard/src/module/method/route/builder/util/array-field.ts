type KeyedField = { id: number; key: string };

export function duplicateFieldKeys(fields: { key: string }[]): Set<string> {
    const counts = new Map<string, number>();

    fields.forEach(({ key }) => counts.set(key, (counts.get(key) || 0) + 1));

    return new Set([...counts].filter(([, count]) => count > 1).map(([key]) => key));
}

export function addArrayField<T extends KeyedField>(fields: T[], field: Omit<T, "key" | "id">): T[] {
    let key = "newField";
    let index = 1;

    while (fields.some((item) => item.key === key)) {
        key = `newField${index++}`;
    }

    const id = fields.reduce((highest, item) => Math.max(highest, item.id), -1) + 1;
    return [...fields, { ...field, id, key } as T];
}

export function removeArrayField<T extends KeyedField>(fields: T[], id: number): T[] {
    return fields.filter((field) => field.id !== id);
}

export function renameArrayField<T extends KeyedField>(fields: T[], id: number, newKey: string): T[] {
    const key = newKey.trim();

    const field = fields.find((item) => item.id === id);
    if (!field || key === field.key) return fields;

    return fields.map((item) => (item.id === id ? { ...item, key } : item));
}

export function updateArrayField<T extends KeyedField>(fields: T[], id: number, value: T): T[] {
    return fields.map((field) => (field.id === id ? value : field));
}

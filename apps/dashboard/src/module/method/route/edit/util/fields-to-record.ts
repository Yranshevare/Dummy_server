
import type { QueryEntry } from "../type";
import type { query as ApiQuery } from "@workspace/types/query-type";
import type { BodyEntry } from "../type";
import type { body as ApiBody } from "@workspace/types/body-type";
import type { GetCookieEntry } from "../type";
import type { SetCookieEntry } from "../type";
import type { apiData } from "@workspace/types/api-type";

function queryFieldsToRecord(fields: QueryEntry[]): Record<string, ApiQuery> {
    const record: Record<string, ApiQuery> = {};

    fields.forEach(({ key, id, ...field }) => {
        record[key] = field;
    });

    return record;
}

function bodyFieldsToRecord(fields: BodyEntry[]): Record<string, ApiBody> {
    const record: Record<string, ApiBody> = {};

    fields.forEach(({ key, id, ...field }) => {
        const { body: nestedFields, ...type } = field.type;
        record[key] = {
            ...field,
            type: nestedFields ? { ...type, body: bodyFieldsToRecord(nestedFields) } : type,
        };
    });

    return record;
}

function getCookieFieldsToRecord(fields: GetCookieEntry[]): NonNullable<apiData["getCookies"]> {
    return Object.fromEntries(fields.map(({ key, id, ...cookie }) => [key, cookie]));
}

function setCookieFieldsToRecord(fields: SetCookieEntry[]): NonNullable<apiData["setCookies"]> {
    return Object.fromEntries(fields.map(({ key, id, ...cookie }) => [key, cookie]));
}

export {
    queryFieldsToRecord,
    bodyFieldsToRecord,
    getCookieFieldsToRecord,
    setCookieFieldsToRecord,
};

import { body } from "@workspace/types/body-type";
import { query } from "@workspace/types/query-type";

type ErrorConfig = {
    body: any;
    responseStatus: number;
};

type Method = "get" | "post" | "put" | "patch" | "delete";

type FieldType = "string" | "number" | "boolean" | "json" | "url";

type QueryField = query & { id: number };
type BodyField = Omit<body, "type"> & {
    id: number;
    type: Omit<body["type"], "body"> & {
        body?: Record<string, BodyField>;
    };
};

export type { ErrorConfig, FieldType, Method, QueryField, BodyField };

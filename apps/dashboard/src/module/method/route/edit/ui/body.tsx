
import { Trash2 } from "lucide-react";
import React from "react";

import TextInput from "./components/TextInput";
import SelectInput from "./components/SelectInput";
import Toggle from "./components/Toggle";
import ErrorEditor from "./components/ErrorEditor";
import AddFieldButton from "./components/AddFieldButton";

import removeRecordField from "../util/removeRecordField";
import renameRecordField from "../util/renameRecordField";
import updateRecordField from "../util/updateRecordField";
import makeError from "../util/makeError";

import { BodyField, FieldType } from "../type";

type BodyRecord = Record<string, BodyField>;

type BodyProps = {
    bodyKey: string;
    field: BodyField;
    setBody: React.Dispatch<React.SetStateAction<BodyRecord>>;
    nestingLevel?: number;
};

const fieldTypes: FieldType[] = [
    "string",
    "number",
    "boolean",
    "url",
    "json",
];

export default function Body({
    bodyKey,
    field,
    setBody,
    nestingLevel = 0,
}: BodyProps) {

    // Update nested JSON body
    const setNestedBody: React.Dispatch<
        React.SetStateAction<BodyRecord>
    > = (action) => {
        setBody((prev) => {
            const currentField = prev[bodyKey];

            const currentBody = currentField.type.body || {};

            const updatedBody =
                typeof action === "function"
                    ? action(currentBody)
                    : action;

            return updateRecordField(prev, bodyKey, {
                ...currentField,
                type: {
                    ...currentField.type,
                    body: updatedBody,
                },
            } as BodyField);
        });
    };

    // Add nested property
    const addNestedField = () => {
        setNestedBody((prev) => {
            let newKey = "newField";
            let count = 1;

            while (newKey in prev) {
                newKey = `newField${count++}`;
            }

            return {
                ...prev,
                [newKey]: {
                    id: Date.now(),
                    type: {
                        type: "string",
                        error: makeError(),
                    },
                    required: false,
                    error: makeError(),
                },
            };
        });
    };

    return (
        <div className="p-4 border border-gray-200 rounded-lg space-y-4">

            {/* Header */}
            <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-gray-800">
                    Body Field
                </p>

                <button
                    type="button"
                    onClick={() =>
                        setBody((prev) =>
                            removeRecordField(prev, bodyKey)
                        )
                    }
                    className="text-gray-400 hover:text-red-600"
                >
                    <Trash2 size={15} />
                </button>
            </div>

            {/* Field Name & Data Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                <TextInput
                    label="Field Name"
                    value={bodyKey}
                    onChange={(v) =>
                        setBody((prev) =>
                            renameRecordField(prev, bodyKey, v)
                        )
                    }
                    placeholder="username"
                />

                <SelectInput
                    label="Data Type"
                    value={field.type.type}
                    onChange={(v) =>
                        setBody((prev) =>
                            updateRecordField(prev, bodyKey, {
                                ...field,
                                type: {
                                    ...field.type,
                                    type: v as FieldType,
                                    body:
                                        v === "json"
                                            ? field.type.body || {}
                                            : undefined,
                                },
                            } as BodyField)
                        )
                    }
                    options={fieldTypes}
                />
            </div>

            {/* Data Type Error */}
            <ErrorEditor
                title="Data Type Error"
                value={field.type.error}
                onChange={(v) =>
                    setBody((prev) =>
                        updateRecordField(prev, bodyKey, {
                            ...field,
                            type: {
                                ...field.type,
                                error: v,
                            },
                        })
                    )
                }
            />

            {/* Required */}
            <Toggle
                label="Required"
                checked={field.required}
                onChange={(v) =>
                    setBody((prev) =>
                        updateRecordField(prev, bodyKey, {
                            ...field,
                            required: v,
                        })
                    )
                }
            />

            {field.required && (
                <ErrorEditor
                    title="Required Validation Error"
                    value={field.error}
                    onChange={(v) =>
                        setBody((prev) =>
                            updateRecordField(prev, bodyKey, {
                                ...field,
                                error: v,
                            })
                        )
                    }
                />
            )}

            {/* Equals Validation */}
            <div className="border border-gray-100 rounded-lg p-3 space-y-3">

                <Toggle
                    label="Enable Equals Validation"
                    description="Require this field to match a specific value"
                    checked={!!field.equals}
                    onChange={(v) =>
                        setBody((prev) =>
                            updateRecordField(prev, bodyKey, {
                                ...field,
                                equals: v
                                    ? {
                                        value: "",
                                        error: makeError(),
                                    }
                                    : undefined,
                            } as BodyField)
                        )
                    }
                />

                {field.equals && (
                    <>
                        <TextInput
                            label="Expected Value"
                            value={
                                typeof field.equals.value === "string"
                                    ? field.equals.value
                                    : JSON.stringify(field.equals.value)
                            }
                            onChange={(v) =>
                                setBody((prev) =>
                                    updateRecordField(prev, bodyKey, {
                                        ...field,
                                        equals: {
                                            ...field.equals!,
                                            value: v,
                                        },
                                    } as BodyField)
                                )
                            }
                            placeholder="Expected value"
                        />

                        <ErrorEditor
                            title="Equals Validation Error"
                            value={field.equals.error}
                            onChange={(v) =>
                                setBody((prev) =>
                                    updateRecordField(prev, bodyKey, {
                                        ...field,
                                        equals: {
                                            ...field.equals!,
                                            error: v,
                                        },
                                    } as BodyField)
                                )
                            }
                        />
                    </>
                )}
            </div>

            {/* Recursive JSON Body */}
            {field.type.type === "json" && (
                <div
                    className={`border ${
                        nestingLevel % 2 === 0
                            ? "bg-gray-100"
                            : "bg-white"
                    } border-gray-200 rounded-lg p-3 space-y-3`}
                >
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-gray-700">
                            Nested Properties
                        </p>
                    </div>

                    {Object.entries(field.type.body || {}).length === 0 ? (
                        <p className="text-xs text-gray-400 text-center py-4">
                            No nested properties. Add a field to get started.
                        </p>
                    ) : (
                        <div className="space-y-3 pl-2 border-l-2 border-gray-100">
                            {Object.entries(field.type.body || {}).map(
                                ([key, nestedField]) => (
                                    <Body
                                        key={nestedField.id}
                                        nestingLevel={nestingLevel + 1}
                                        bodyKey={key}
                                        field={nestedField}
                                        setBody={setNestedBody}
                                    />
                                )
                            )}
                        </div>
                    )}

                    <AddFieldButton
                        label="Add Body Field"
                        onClick={addNestedField}
                    />
                </div>
            )}
        </div>
    );
}

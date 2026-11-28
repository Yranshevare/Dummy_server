import { Trash2 } from "lucide-react";
import React from "react";
import TextInput from "./components/TextInput";
import SelectInput from "./components/SelectInput";
import Toggle from "./components/Toggle";
import ErrorEditor from "./components/ErrorEditor";
import updateRecordField from "../util/updateRecordField";
import makeError from "../util/makeError";
import renameRecordField from "../util/renameRecordField";
import removeRecordField from "../util/removeRecordField";
import { query } from "@workspace/types/query-type";

export default function Query({ queryKey, field, setQuery }: { queryKey: string; field: query; setQuery: React.Dispatch<React.SetStateAction<any>> }) {

    return (
        <div className="p-4 border border-gray-200 rounded-lg space-y-4">   
            <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-gray-800">Query Field</p>

                <button type="button" onClick={() => setQuery((prev: any) => removeRecordField(prev, queryKey))} className="text-gray-400 hover:text-red-600">
                    <Trash2 size={15} />
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <TextInput label="Field Name" value={queryKey} onChange={(v) => setQuery((prev:any) => renameRecordField(prev, queryKey, v))} placeholder="page" />

                <SelectInput
                    label="Data Type"
                    value={field.type?.type || "string"}
                    onChange={(v) =>
                        setQuery((prev: any) =>
                            updateRecordField(prev, queryKey, {
                                ...field,
                                type: {
                                    ...field.type,
                                    type: v,
                                    error: field.type?.error || makeError(),
                                },
                            })
                        )
                    }
                    options={["string", "number", "boolean"]}
                />
            </div>

            <ErrorEditor
                title="Type Validation Error"
                value={field.type?.error || makeError()}
                onChange={(v) =>
                    setQuery((prev: any) =>
                        updateRecordField(prev, queryKey, {
                            ...field,
                            type: { ...field.type, error: v },
                        })
                    )
                }
            />

            <Toggle
                label="Required"
                checked={field.required}
                onChange={(v) => setQuery((prev: any) => updateRecordField(prev, queryKey, { ...field, required: v }))}
            />
            {
                field.required && (
                    <ErrorEditor
                        title="Required Validation Error"
                        value={field.error || makeError()}
                        onChange={(v) => setQuery((prev: any) => updateRecordField(prev, queryKey, { ...field, error: v }))}
                    />
                )
            }

            <div className="border border-gray-100 rounded-lg p-3 space-y-3">
                <Toggle
                    label="Enable Equals Validation"
                    description="Require this field to match a specific value"
                    checked={!!field.equals}
                    onChange={(v) =>
                        setQuery((prev: any) =>
                            updateRecordField(prev, queryKey, {
                                ...field,
                                equals: v ? { value: "", error: makeError() } : undefined,
                            })
                        )
                    }
                />

                {field.equals && (
                    <>
                        <TextInput
                            label="Expected Value"
                            value={typeof field.equals.value === "string" ? field.equals.value : JSON.stringify(field.equals.value)}
                            onChange={(v) =>
                                setQuery((prev: any) =>
                                    updateRecordField(prev, queryKey, {
                                        ...field,
                                        equals: { ...field.equals, value: v },
                                    })
                                )
                            }
                            placeholder="Expected value"
                        />

                        <ErrorEditor
                            title="Equals Validation Error"
                            value={field.equals.error || makeError()}
                            onChange={(v) =>
                                setQuery((prev: any) =>
                                    updateRecordField(prev, queryKey, {
                                        ...field,
                                        equals: { ...field.equals, error: v },
                                    })
                                )
                            }
                        />
                    </>
                )}
            </div>
        </div>
    );
}

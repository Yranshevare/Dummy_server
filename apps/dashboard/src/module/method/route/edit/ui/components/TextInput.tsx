import { useId } from "react";
import { inputClass, labelClass } from "../../style/style";

export default function TextInput({
    label,
    value,
    onChange,
    placeholder,
    type = "text",
    error,
}: {
    label: string;
    value: any;
    onChange: (value: string) => void;
    placeholder?: string;
    type?: string;
    error?: string;
}) {
    const errorId = useId();

    return (
        <div className="min-w-0" data-duplicate-field={error ? "true" : undefined}>
            <label className={labelClass}>{label}</label>
            <input
                type={type}
                value={value ?? ""}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className={`${inputClass}${error ? " border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
            />
            {error && (
                <p id={errorId} className="mt-1 text-xs text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

import { useId } from "react";
import { labelClass } from "../../style/style";

export default function TextArea({
    label,
    value,
    onChange,
    placeholder,
    rows = 3,
    error,
}: {
    label: string;
    value: any;
    onChange: (value: string) => void;
    placeholder?: string;
    rows?: number;
    error?: string;
}) {
    const errorId = useId();

    return (
        <div data-json-validation-error={error ? "true" : undefined}>
            <label className={labelClass}>{label}</label>
            <textarea
                value={value ?? ""}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                rows={rows}
                className={`w-full min-h-20 p-3 rounded-lg border bg-white text-sm text-gray-800 outline-none resize-y focus:ring-2 placeholder:text-gray-400 font-mono ${
                    error ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border-gray-200 focus:border-gray-400 focus:ring-gray-900/5"
                }`}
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

import { Code2 } from "lucide-react";
import { Fragment } from "react";

function JsonViewer({ data }: { data: any }) {
    let formatted = "";

    try {
        const parsed = typeof data === "string" ? JSON.parse(data) : data;

        formatted = JSON.stringify(parsed, null, 2);
    } catch {
        formatted = String(data ?? "");
    }

    const highlightJson = (json: string) => {
        const tokens = json.split(
            /("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"\s*:)|("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*")|(\b(?:true|false|null)\b)|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|([{}\[\]])|([,:])/g
        );

        return tokens.map((token, index) => {
            if (!token) return null;

            let color = "text-gray-300";

            if (/^".*"\s*:$/.test(token)) {
                color = "text-red-400"; // Keys
            } else if (/^"/.test(token)) {
                color = "text-green-300"; // String values
            } else if (/^(true|false)$/.test(token)) {
                color = "text-purple-400"; // Boolean
            } else if (token === "null") {
                color = "text-red-400"; // Null
            } else if (/^-?\d/.test(token)) {
                color = "text-orange-300"; // Numbers
            } else if (/^[{}\[\]]$/.test(token)) {
                color = "text-white"; // Brackets
            } else if (/^[,:]$/.test(token)) {
                color = "text-gray-500"; // Commas and colons
            }

            return (
                <Fragment key={index}>
                    <span className={color}>{token}</span>
                </Fragment>
            );
        });
    };

    return (
        <div className="rounded-lg bg-gray-950 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-800">
                <div className="flex items-center gap-2 text-gray-400">
                    <Code2 size={14} />
                    <span className="text-xs font-medium">JSON</span>
                </div>

                <span className="text-[10px] text-gray-500 uppercase tracking-wider">Response Data</span>
            </div>

            <pre className="p-4 text-xs sm:text-sm overflow-x-auto leading-6 whitespace-pre-wrap break-words font-mono">
                <code>{highlightJson(formatted || "No data available")}</code>
            </pre>
        </div>
    );
}

export default JsonViewer;

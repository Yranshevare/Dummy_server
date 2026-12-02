export default function isValidErrorBody(body: unknown): boolean {
    if (typeof body !== "string") return body !== undefined;
    if (body.trim() === "") return true;

    try {
        JSON.parse(body);
        return true;
    } catch {
        return false;
    }
}

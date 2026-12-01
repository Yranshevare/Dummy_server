import YAML from "yaml";

export async function yamlConvertor<T>(data: T): Promise<string> {
    try {
        return YAML.stringify(data);
    } catch (error) {
        throw new Error((error as Error).message);
    }
}

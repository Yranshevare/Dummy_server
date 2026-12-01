"use server"
import { yamlConvertor } from "@workspace/util/yaml-convertor";
import { writeFile } from "node:fs/promises";

export async function yamlSaver<T>(filePath: string, data: T): Promise<void> {
    try {
        const yaml = await yamlConvertor(data); // convert data to yaml
        await writeFile(filePath, yaml, "utf-8");
    } catch (error) {
        throw new Error((error as Error).message);
    }
}
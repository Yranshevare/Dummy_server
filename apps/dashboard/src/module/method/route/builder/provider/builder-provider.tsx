"use client";

import { useContext } from "react";
import { createContext } from "react";
import { BodyEntry, GetCookieEntry, Method, QueryEntry, SetCookieEntry } from "../../type";
import { query } from "@workspace/types/query-type";
import { body } from "@workspace/types/body-type";
import { getCookie, setCookie } from "@workspace/types/cookie-type";
import { apiData } from "@workspace/types/api-type";
import { bodyFieldsToRecord, getCookieFieldsToRecord, queryFieldsToRecord, setCookieFieldsToRecord } from "../util/fields-to-record";
import readYaml from "@/lib/read-ymal";
import { GET_PATH, POST_PATH, PUT_PATH, PATCH_PATH, DELETE_PATH } from "@workspace/util/constant";
import { yamlSaver } from "@/lib/save-yaml";

type saveDataPropsType = {
    route: string;
    method: Method;
    latency: string;
    response: any;
    responseStatus: number;
    query: QueryEntry[];
    body: BodyEntry[];
    getCookies: GetCookieEntry[];
    setCookies: SetCookieEntry[];
};

type BuilderContextType = {
    saveData: (props: saveDataPropsType) => Promise<void>;
};

const BuilderContext = createContext<BuilderContextType>({} as BuilderContextType);

const path = {
    GET: GET_PATH,
    POST: POST_PATH,
    PUT: PUT_PATH,
    PATCH: PATCH_PATH,
    DELETE: DELETE_PATH,
}

export default function BuilderProvider({ children }: { children: React.ReactNode }) {
    async function saveData({route, method, latency, response, responseStatus, query, body, getCookies, setCookies }: saveDataPropsType) {
        // console.log(method, latency, response, responseStatus, query, body, getCookies, setCookies);

        const configuredApi: apiData = {
            method: method.toUpperCase() as apiData["method"],
            latency: latency ? Number(latency) : undefined,
            response,
            responseStatus,
            query: query.length > 0 ? queryFieldsToRecord(query) : undefined,
            body: body.length > 0 ? bodyFieldsToRecord(body) : undefined,
            getCookies: getCookies.length > 0 ? getCookieFieldsToRecord(getCookies) : undefined,
            setCookies: setCookies.length > 0 ? setCookieFieldsToRecord(setCookies) : undefined,
        };

        const filePath = path[method.toUpperCase() as keyof typeof path];

        const apiList = await readYaml(filePath); // Read the YAML file

        if(apiList[route]){
            throw new Error(`Route ${route} already exists in ${method.toUpperCase()} API list.`);
        }else{
            apiList[route] = configuredApi; // Add the new route configuration
        }

        // save the yml file with the updated apiList
        await yamlSaver(filePath, apiList);

        console.log("Final API Configuration:", configuredApi);
    }

    return <BuilderContext.Provider value={{ saveData }}>{children}</BuilderContext.Provider>;
}

export function useBuilder() {
    return useContext(BuilderContext);
}

"use client";
import React, { useEffect, useState } from "react";
import { Method } from "../../type";
import { methods } from "../../constant";
import { useAllApi } from "@/module/all-api/provider/all-api";

export default function Editor({ params }: { params: Promise<{ method: string; route: string }> }) {
    const [method, setMethod] = useState<Method>("get");
    const [route, setRoute] = useState("");

    const {deleteApi, getApi, patchApi, postApi, putApi} = useAllApi()  // list of all api with respect to method and route

    useEffect(() => {
        let cancelled = false;

        async function loadRoute() {
            const { method: routeMethod, route: routeName } = await params;

            if (cancelled) return;

            const decodedRoute = decodeURIComponent(routeName);

            setMethod(methods.includes(routeMethod.toLowerCase() as Method) ? (routeMethod.toLowerCase() as Method) : "get");

            setRoute(decodedRoute);

            // Automatically identify dynamic route parameters.
            const matches = decodedRoute.match(/:([a-zA-Z0-9_]+)/g) || [];

            const initialParams: Record<string, string> = {};

            matches.forEach((match) => {
                initialParams[match.slice(1)] = "";
            });
        }

        loadRoute();

        return () => {
            cancelled = true;
        };
    }, [params]);
    return <div></div>;
}

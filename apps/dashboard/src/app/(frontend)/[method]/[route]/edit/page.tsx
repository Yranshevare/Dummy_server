import Editor from "@/module/method/route/edit/ui/page";
import BuilderProvider from "@/module/method/route/builder/provider/builder-provider";
import React from "react";

export default function page({ params }: { params: Promise<{ method: string; route: string }> }) {
    return (
        <BuilderProvider>
            <Editor params={params} />
        </BuilderProvider>
    );
}

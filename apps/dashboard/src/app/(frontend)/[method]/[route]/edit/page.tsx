import Editor from "@/module/method/route/edit/ui/page";
import React from "react";

export default function page({ params }: { params: Promise<{ method: string; route: string }> }) {
    return (
        <div>
            <Editor params={params} />
        </div>
    );
}

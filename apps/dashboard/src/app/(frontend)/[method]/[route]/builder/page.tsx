import Builder from "@/module/method/route/builder/ui/page";
import BuilderProvider from "@/module/method/route/builder/provider/builder-provider";

export default function Page({ params }: { params: Promise<{ method: string; route: string }> }) {
    return (
        <BuilderProvider>
            <Builder params={params} />
        </BuilderProvider>
    );
}

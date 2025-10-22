'use client';
import { useKratosFlow } from "@/app/hooks/useKratosFlow";
import "@ory/elements-react/theme/styles.css"

export default function ErrorPage() {
    const { flow } = useKratosFlow('errors');

    return (
        <main className="p-4 pb-8 flex items-center justify-center flex-col min-h-screen">
            <div className="flex flex-col items-center gap-6">
                <h1 className="text-2xl font-bold text-red-600">Oops!</h1>
                <p className="mt-4 text-gray-700">{flow?.error?.message}</p>
                <button
                    onClick={() => window.history.back()}
                >
                    Go Back
                </button>
            </div>
        </main>
    );
}
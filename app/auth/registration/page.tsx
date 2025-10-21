'use client'
import { Registration } from "@ory/elements-react/theme"
import { useKratosFlow } from '@/app/hooks/useKratosFlow';
import "@ory/elements-react/theme/styles.css"
import config from "@/ory.config"
import {useEffect} from "react";

export default function RegistrationPage() {
    const { flow, loading, error } = useKratosFlow('registration');

    useEffect(() => {
        if (error?.message.includes('A valid session was detected and thus registration is not possible.')) {
            window.location.href = 'https://welcome.o10r.io';
            return;
        }
        if (error?.message.includes('401') || error?.message.includes('Not authenticated')) {
            window.location.href = '/auth/login';
            return;
        }
    }, [error]);

    if (error) {
        return (<main className="p-4 pb-8 flex items-center justify-center flex-col min-h-screen">
            <div className="p-4 text-red-500">Error: {error.message}</div>
        </main>)
    }
    if (loading || !flow) {
        return <div>Loading...</div>;
    }

    return (<main className="p-4 pb-8 flex items-center justify-center flex-col min-h-screen">
        <Registration
        flow={flow}
        config={config}
        components={{
            Card: {
                Root: ({ children }) => (
                    <div className="flex flex-col items-center gap-6">
                        <div className="size-40">
                            <img alt="logo" src="/logo.jpg"/>
                        </div>
                        <div className="ory-elements">
                            <div className="flex w-full flex-1 items-start justify-center font-sans-default sm:w-[480px] sm:max-w-[480px] sm:items-center">
                                <div className="relative grid w-full grid-cols-1 gap-8 border-b border-form-border-default bg-form-background-default px-8 py-12 sm:rounded-cards sm:border sm:px-12 sm:py-14">
                                    {children}
                                </div>
                            </div>
                        </div>
                    </div>
                ),
                Header: () => (
                    <div className="text-right text-xs text-gray-500">
                        © 2025 Enthusiast powered
                    </div>
                ),
            },
        }}
        />
    </main>)
}
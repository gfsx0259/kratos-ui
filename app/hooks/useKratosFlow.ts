'use client';
import { useEffect, useState } from 'react';

type FlowType = 'registration' | 'login' | 'settings' | 'verification' | 'errors';

export function useKratosFlow(flowType: FlowType) {
    const [flow, setFlow] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const searchParams = new URLSearchParams(window.location.search)

        const flowId = searchParams?.get('flow');
        const errorId = searchParams?.get('id');

        let url: string;

        if (flowId) {
            url = `${process.env.NEXT_PUBLIC_ORY_SDK_URL}/self-service/${flowType}/flows?id=${flowId}`;
        } else if (errorId) {
            url = `${process.env.NEXT_PUBLIC_ORY_SDK_URL}/self-service/${flowType}?id=${errorId}`;
        } else {
            url = `${process.env.NEXT_PUBLIC_ORY_SDK_URL}/self-service/${flowType}/browser`;
        }

        fetch(url, {
            credentials: 'include',
            headers: { Accept: 'application/json' },
        })
            .then(async res => {
                const data = await res.json();
                if (errorId) {
                    setFlow(data)
                } else {
                    if (!res.ok) {
                        window.location.href = `${process.env.NEXT_PUBLIC_ORY_SDK_URL}/auth/error?message=${data?.message}`;
                        return;
                    }
                    if (!data.ui?.nodes) {
                        window.location.href = `${process.env.NEXT_PUBLIC_ORY_SDK_URL}/auth/error?message=Can not render flow`;
                        return;
                    }

                    setFlow(data);
                }
            })
            .finally(() => {
                setLoading(false);
            });
    }, [flowType]);

    return { flow, loading };
}
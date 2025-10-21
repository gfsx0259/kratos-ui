'use client';
import { useEffect, useState } from 'react';

type FlowType = 'registration' | 'login' | 'settings' | 'verification';

export function useKratosFlow(flowType: FlowType, searchParams?: URLSearchParams) {
    const [flow, setFlow] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const flowId = searchParams?.get('flow');

        let url: string;

        if (flowId) {
            url = `${process.env.NEXT_PUBLIC_ORY_SDK_URL}/self-service/${flowType}/flows?id=${flowId}`;
        } else {
            url = `${process.env.NEXT_PUBLIC_ORY_SDK_URL}/self-service/${flowType}/browser`;
        }

        fetch(url, {
            credentials: 'include',
            headers: { Accept: 'application/json' },
        })
            .then(async res => {
                const data = await res.json();

                if (!res.ok) {
                    setError(new Error(`HTTP ${res.status}: ${data?.error?.reason}`));
                    return;
                }

                if (data.ui?.nodes) {
                    setFlow(data);
                } else {
                    setError(new Error('Can not parse ui nodes'));
                }
            })
            .catch(err => {
                setError(new Error(`Failed to fetch ${flowType} flow: ${err.message}`));
            })
            .finally(() => {
                setLoading(false);
            });
    }, [flowType]);

    return { flow, loading, error };
}
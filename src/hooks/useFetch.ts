import { useState, useEffect } from 'react';

const useFetch = (url: string, params?: Record<string, string>) => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const queryString = params ? new URLSearchParams(params).toString() : '';
                const response = await fetch(`${url}${queryString ? '?' + queryString : ''}`);
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const result = await response.json();
                setData(result);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [url, params]);

    return { data, loading, error };
};

export default useFetch;
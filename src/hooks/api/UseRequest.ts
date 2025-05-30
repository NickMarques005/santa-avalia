import { useCallback } from 'react';
import { Response } from '@/types/api/ResponseTypes';
import { useLoading } from '../loading/useLoading';

export const useRequest = () => {
    const { loading, setLoading } = useLoading();

    const handleRequest = useCallback(async <T>(
        requestFn: () => Promise<Response<T>>
    ): Promise<Response<T>> => {
        setLoading(true);

        try {
            const response = await requestFn();

            if (!response.success) {
                console.error('Request error:', response.error);
            }

            return response;
        } catch (error) {
            console.error('Request failed:', error);

            return {
                success: false,
                error:
                    error instanceof Error
                        ? error.message
                        : 'Erro inesperado na requisição.',
            };
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        handleRequest,
        loading,
    };
};

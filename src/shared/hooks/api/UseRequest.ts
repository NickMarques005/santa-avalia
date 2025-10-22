import { useCallback } from 'react';
import { Response } from '@/shared/types/api/response.types';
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
                console.error('Requisição deu erro:', response.error);
            }

            return response;
        } catch (error) {
            console.error('Requisição falhou:', error);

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
    }, [setLoading]);

    return {
        handleRequest,
        loading,
    };
};

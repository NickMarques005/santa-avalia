import { useCallback } from 'react';

import { SetLoading } from '../../types/loading/LoadingTypes';
import { Response } from '../../types/api/ResponseTypes';

export interface ServiceFunction<T, Params extends any[]> {
    (...args: Params): Promise<Response<T>>;
}

export interface RequestParams<T, Params extends any[]> {
    serviceFunction: ServiceFunction<T, Params>;
    setLoading: SetLoading;
    params?: Params;
    onAfterSuccess?: (res: Response<T>) => Promise<void> | void;
    stopLoading?: boolean;
}

export const useRequest = () => {
    const HandleRequest = useCallback(async <T, Params extends any[]>(
        { serviceFunction, setLoading, params, onAfterSuccess, stopLoading = true }: RequestParams<T, Params>
    ): Promise<Response<T>> => {
        setLoading(true);

        try {
            const response = await serviceFunction(...(params ?? ([] as unknown as Params)));

            if (response.success && onAfterSuccess) {
                await onAfterSuccess(response);
            }

            return response;
        } catch (error) {
            console.error('(HandleRequest) Erro ao fazer requisição:', error);
            return { success: false, error: (error as Error).message };
        } finally {
            if (stopLoading) setLoading(false);
        }
    }, []);

    return { HandleRequest };
};
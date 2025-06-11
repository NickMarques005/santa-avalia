import { Token } from '@/types/auth/authSession';
import { Response } from '@/types/api/response';
import useServerAttributes from '@/shared/constants/server/ServerUrl';

export interface MakeRequestOptions<T = any> {
    endpoint: string;
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    data?: any;
    token?: Token;
    queryParams?: Record<string, string | number | boolean>;
    pathParams?: string;
}

const makeHeaders = (token?: Token): HeadersInit => {
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
};

export const MakeRequest = async <T>({
    endpoint,
    method = 'GET',
    data,
    token,
    queryParams,
    pathParams,
}: MakeRequestOptions<T>): Promise<Response<T>> => {
    const { fullApiServerUrl } = useServerAttributes();

    let url = pathParams
        ? `${fullApiServerUrl}/${endpoint}/${pathParams}`
        : `${fullApiServerUrl}/${endpoint}`;

    if (queryParams) {
        const query = new URLSearchParams();
        Object.entries(queryParams).forEach(([key, value]) => {
            if (value !== undefined) query.append(key, String(value));
        });
        url += `?${query.toString()}`;
    }

    const headers = makeHeaders(token);

    const options: RequestInit = {
        method,
        headers,
        credentials: 'include',
        body: method !== 'GET' && data ? JSON.stringify(data) : undefined,
    };

    try {
        const res = await fetch(url, options);
        const resData = await res.json();

        if (!res.ok) {
            return {
                success: false,
                error: resData?.error || `(${res.status}) Houve um erro.`,
            };
        }

        return resData as Response<T>;
    } catch (err) {
        console.error('Erro na requisição:', err);
        return { success: false, error: (err as Error).message };
    }
};

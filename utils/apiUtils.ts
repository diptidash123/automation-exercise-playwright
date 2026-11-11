
import { APIRequestContext, APIResponse } from '@playwright/test';

export async function getAPIResponse(request: APIRequestContext, endpoint: string): Promise<APIResponse> {

    return await request.get(endpoint);
}

export async function postAPIResponse(request: APIRequestContext, endpoint: string, payload: Record<string, string>): Promise<APIResponse> {

    return await request.post(endpoint, { form: payload });
}

export async function deleteAPIResponse(request: APIRequestContext, endpoint: string, payload: Record<string, string>): Promise<APIResponse> {

    return await request.delete(endpoint,
        {
            form: payload
        });
}
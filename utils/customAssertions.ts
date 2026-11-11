
import { expect, APIResponse } from '@playwright/test';

export async function expectSuccessfulAPIResponse(response: APIResponse): Promise<void> 
{

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.responseCode).toBe(200);

    expect(responseBody.message).toBeTruthy();
}

export function expectValidEmail(email: string): void 
{
    expect(email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
}

export function expectNonEmptyString(value: string): void 
{
    expect(value).toBeTruthy();
    expect(typeof value).toBe('string');
}
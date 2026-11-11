// What have we achieved?
// - The endpoint is written only once.
// - The request logic is reusable.
// - You can pass different email/password combinations.
// - You can call this method from multiple API tests.
// - You can also use it in UI test setup when appropriate.
import { APIRequestContext, APIResponse } from '@playwright/test';

export class AuthAPI {

    constructor(private request: APIRequestContext) {}

    // Reusable login API method
    async verifyLogin(email: string, password: string): Promise<APIResponse> {

        const response = await this.request.post(
            'https://automationexercise.com/api/verifyLogin',
            {
                form: {
                    email,
                    password
                }
            }
        );

        return response;
    }
}
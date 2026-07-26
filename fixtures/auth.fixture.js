import { test as base, request, expect } from '@playwright/test';
import { AuthApi } from '../services/token.api';

export const test = base.extend({
  authRequest: async ({}, use) => {
    const apiContext = await request.newContext({
      baseURL: 'https://serverest.dev'
    });

    const authApi = new AuthApi(apiContext);

    const response = await authApi.login(
      'fulano@qa.com',
      'teste'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();
    const token = body.authorization;

    const authContext = await request.newContext({
      baseURL: 'https://serverest.dev',
      extraHTTPHeaders: {
        authorization: token,
        'Content-Type': 'application/json'
      }
    });

    await use(authContext);

    console.log ('TOKEN GERADO:',token);

    await apiContext.dispose();
    await authContext.dispose();
  }
});

export { expect };
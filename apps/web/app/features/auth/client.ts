import { backendUrl, publishableKey } from './config.ts';
import { createClient, type BackendClient } from '@aws-amplifygen3/backend-client-js';
import type { Database } from '@loans/core';

let client: BackendClient<Database> | undefined;

export const getBackend = () => {
  client ??= createClient<Database>(backendUrl, publishableKey, { auth: { sessionStore: 'cookie' } });
  return client;
};

export const getAuth = () => getBackend().auth;

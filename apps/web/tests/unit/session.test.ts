import { afterAll, beforeAll, beforeEach, describe, expect, jest, test } from '@jest/globals';

const sessionCookie = jest.fn<() => string | undefined>();
const getUser = jest.fn<() => Promise<unknown>>();

jest.mock('next/headers', () => ({ cookies: async () => ({}) }));
jest.mock('@aws-amplifygen3/auth-js/server', () => ({
  getSessionCookie: () => sessionCookie(),
  createServerAuth: () => ({ getUser }),
}));

describe('requireReviewer tests', () => {
  let requireReviewer: typeof import('../../app/features/auth/session.ts').requireReviewer;

  beforeAll(async () => {
    jest.replaceProperty(process, 'env', {
      ...process.env,
      NEXT_PUBLIC_AMPLIFY_URL: 'https://example.test',
      NEXT_PUBLIC_AMPLIFY_KEY: 'test',
    });
    ({ requireReviewer } = await import('../../app/features/auth/session.ts'));
  });

  afterAll(() => {
    jest.restoreAllMocks();
  });

  beforeEach(() => {
    jest.clearAllMocks();
    sessionCookie.mockReturnValue('session');
  });

  test('redirects a signed-out visitor without requesting a user', async () => {
    sessionCookie.mockReturnValue(undefined);

    await expect(requireReviewer()).rejects.toMatchObject({ digest: expect.stringContaining(';/login;') });
    expect(getUser).not.toHaveBeenCalled();
  });

  test('redirects an unverified reviewer', async () => {
    getUser.mockResolvedValue({ data: { user: { emailVerified: false } } });

    await expect(requireReviewer()).rejects.toMatchObject({ digest: expect.stringContaining(';/login;') });
  });

  test('returns the verified reviewer', async () => {
    const user = { id: 'reviewer', emailVerified: true };
    getUser.mockResolvedValue({ data: { user } });

    await expect(requireReviewer()).resolves.toEqual(user);
  });
});
